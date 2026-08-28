import fs from "node:fs";
import path from "node:path";

function typeMatches(value, expected) {
  if (expected === "null") return value === null;
  if (expected === "array") return Array.isArray(value);
  if (expected === "object") return value !== null && typeof value === "object" && !Array.isArray(value);
  if (expected === "integer") return Number.isInteger(value);
  if (expected === "number") return typeof value === "number" && Number.isFinite(value);
  return typeof value === expected;
}

function resolvePointer(document, pointer) {
  if (!pointer.startsWith("#/")) throw new Error(`Only local JSON Schema references are supported: ${pointer}`);
  return pointer.slice(2).split("/").reduce((node, part) => node[part.replaceAll("~1", "/").replaceAll("~0", "~")], document);
}

function displayPath(parts) {
  return parts.length ? `$${parts.map((part) => typeof part === "number" ? `[${part}]` : `.${part}`).join("")}` : "$";
}

export function validateJsonSchema(value, schema, options = {}) {
  const rootSchema = options.rootSchema ?? schema;
  const errors = [];

  function add(parts, keyword, message) {
    errors.push({ path: displayPath(parts), keyword, message });
  }

  function visit(current, rule, parts) {
    if (!rule || typeof rule !== "object") return;
    if (rule.$ref) return visit(current, resolvePointer(rootSchema, rule.$ref), parts);

    if (rule.allOf) for (const child of rule.allOf) visit(current, child, parts);
    if (rule.anyOf) {
      const matches = rule.anyOf.filter((child) => validateJsonSchema(current, child, { rootSchema }).length === 0);
      if (!matches.length) add(parts, "anyOf", "must match at least one allowed shape");
    }
    if (rule.oneOf) {
      const matches = rule.oneOf.filter((child) => validateJsonSchema(current, child, { rootSchema }).length === 0);
      if (matches.length !== 1) add(parts, "oneOf", `must match exactly one allowed shape; matched ${matches.length}`);
    }
    if (rule.not && validateJsonSchema(current, rule.not, { rootSchema }).length === 0) add(parts, "not", "matches a forbidden shape");
    if (rule.if) {
      const matchesIf = validateJsonSchema(current, rule.if, { rootSchema }).length === 0;
      if (matchesIf && rule.then) visit(current, rule.then, parts);
      if (!matchesIf && rule.else) visit(current, rule.else, parts);
    }

    if (rule.const !== undefined && JSON.stringify(current) !== JSON.stringify(rule.const)) add(parts, "const", `must equal ${JSON.stringify(rule.const)}`);
    if (rule.enum && !rule.enum.some((item) => JSON.stringify(item) === JSON.stringify(current))) add(parts, "enum", `must be one of ${rule.enum.map((item) => JSON.stringify(item)).join(", ")}`);

    if (rule.type) {
      const expected = Array.isArray(rule.type) ? rule.type : [rule.type];
      if (!expected.some((item) => typeMatches(current, item))) {
        add(parts, "type", `must be ${expected.join(" or ")}`);
        return;
      }
    }

    if (typeof current === "string") {
      if (rule.minLength !== undefined && current.length < rule.minLength) add(parts, "minLength", `must contain at least ${rule.minLength} character(s)`);
      if (rule.maxLength !== undefined && current.length > rule.maxLength) add(parts, "maxLength", `must contain no more than ${rule.maxLength} character(s)`);
      if (rule.pattern && !new RegExp(rule.pattern).test(current)) add(parts, "pattern", `must match /${rule.pattern}/`);
    }

    if (typeof current === "number") {
      if (rule.minimum !== undefined && current < rule.minimum) add(parts, "minimum", `must be >= ${rule.minimum}`);
      if (rule.maximum !== undefined && current > rule.maximum) add(parts, "maximum", `must be <= ${rule.maximum}`);
      if (rule.exclusiveMinimum !== undefined && current <= rule.exclusiveMinimum) add(parts, "exclusiveMinimum", `must be > ${rule.exclusiveMinimum}`);
      if (rule.exclusiveMaximum !== undefined && current >= rule.exclusiveMaximum) add(parts, "exclusiveMaximum", `must be < ${rule.exclusiveMaximum}`);
    }

    if (Array.isArray(current)) {
      if (rule.minItems !== undefined && current.length < rule.minItems) add(parts, "minItems", `must contain at least ${rule.minItems} item(s)`);
      if (rule.maxItems !== undefined && current.length > rule.maxItems) add(parts, "maxItems", `must contain no more than ${rule.maxItems} item(s)`);
      if (rule.uniqueItems) {
        const serialized = current.map((item) => JSON.stringify(item));
        if (new Set(serialized).size !== serialized.length) add(parts, "uniqueItems", "must not contain duplicate items");
      }
      if (rule.items) current.forEach((item, index) => visit(item, rule.items, [...parts, index]));
    }

    if (current !== null && typeof current === "object" && !Array.isArray(current)) {
      for (const key of rule.required ?? []) if (!(key in current)) add([...parts, key], "required", "is required");
      for (const [key, child] of Object.entries(rule.properties ?? {})) if (key in current) visit(current[key], child, [...parts, key]);
      if (rule.additionalProperties === false) {
        const allowed = new Set(Object.keys(rule.properties ?? {}));
        for (const key of Object.keys(current)) if (!allowed.has(key)) add([...parts, key], "additionalProperties", "is not allowed");
      } else if (rule.additionalProperties && typeof rule.additionalProperties === "object") {
        const declared = new Set(Object.keys(rule.properties ?? {}));
        for (const [key, child] of Object.entries(current)) if (!declared.has(key)) visit(child, rule.additionalProperties, [...parts, key]);
      }
    }
  }

  visit(value, schema, []);
  return errors;
}

export function validateJsonFile(filePath, schemaPath) {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  return { file: path.resolve(filePath), schema: path.resolve(schemaPath), data, errors: validateJsonSchema(data, schema) };
}

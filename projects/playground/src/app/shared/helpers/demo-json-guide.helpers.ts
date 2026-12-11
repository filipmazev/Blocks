import type { IDemoJsonField } from '@playground/interfaces/idemo-json-field.interface';
import type { IDemoTokenReference } from '@playground/interfaces/idemo-token-reference.interface';
import type { DemoValue } from '@playground/types/demo.types';
import type { DemoValueSchema } from '@playground/types/demo-schema.types';

/**
 * Describe JSON alternatives without presenting TypeScript-only values as editable JSON.
 * @param schema - Declaration-derived value schema.
 * @returns A readable summary of allowed values and constraints.
 */
export function describeDemoJsonSchema(schema: DemoValueSchema): string {
  if (schema.reference) return schema.reference.description;

  switch (schema.kind) {
    case 'literal':
      return JSON.stringify(schema.value);
    case 'enum':
      return schema.values.map((value) => JSON.stringify(value)).join(', ');
    case 'union':
      return [...new Set(schema.choices.map((choice) => describeDemoJsonSchema(choice)))].join(' | ');
    case 'array':
      return `Array of ${describeDemoJsonSchema(schema.item)}.${schema.unique ? ' Each value may appear only once.' : ''}`;
    case 'object':
      return schema.additional ? 'Object with the documented fields; additional keys follow the key/value shape below.' : 'Object with the documented fields.';
    case 'unsupported':
      return 'Requires an Angular template, callback, DOM reference or class instance; cannot be supplied as JSON.';
    case 'unknown':
      return 'Application-defined value; the declaration does not constrain its JSON structure.';
    case 'undefined':
      return 'Omit this field; undefined is not JSON.';
    default:
      return schema.kind;
  }
}

/**
 * Collect catalog references for a value without repeating nested object-field inventories.
 * @param schema - Schema whose direct, union or array alternatives may use token or icon names.
 * @returns Unique catalog references for this value.
 */
export function demoJsonTokenReferences(schema: DemoValueSchema): readonly IDemoTokenReference[] {
  if (schema.reference) return [schema.reference];

  const references =
    schema.kind === 'union'
      ? schema.choices.flatMap((choice) => demoJsonTokenReferences(choice))
      : schema.kind === 'array'
        ? demoJsonTokenReferences(schema.item)
        : [];

  return [...new Map(references.map((reference) => [reference.type, reference])).values()];
}

/**
 * Build a deployment-relative catalog URL shared by generated documentation and the interactive reference.
 * @param reference - Icon inventory or token family with optional prefix and inventory-mode filters.
 * @returns A catalog route, including the applicable token filters.
 */
export function demoTokenReferenceHref(reference: IDemoTokenReference): string {
  if (reference.catalog === 'icons') return 'icons';

  const query = new URLSearchParams({ themeOnly: String(reference.themeOnly ?? false) });

  if (reference.category) query.set('category', reference.category);

  if (reference.search) query.set('q', reference.search);

  return `tokens?${query.toString()}`;
}

/**
 * Build nested field rows from the same schema that validates the editor.
 * @param schema - Declaration-derived schema, including field descriptions.
 * @param prefix - Optional parent JSON path; defaults to the root value.
 * @returns All documented nested fields; array paths use [] and record keys use [key].
 */
export function demoJsonFields(schema: DemoValueSchema, prefix: string = ''): IDemoJsonField[] {
  if (schema.kind === 'union') {
    const rows = schema.choices.flatMap((choice) => demoJsonFields(choice, prefix));

    return [...new Map(rows.map((row) => [`${row.path}\0${row.type}\0${row.values}\0${row.required}\0${row.description}`, row])).values()];
  }

  if (schema.kind === 'array') return demoJsonFields(schema.item, `${prefix}[]`);

  if (schema.kind !== 'object') return [];

  const rows = Object.entries(schema.properties).flatMap(([name, child]) => {
    const path = prefix ? `${prefix}.${name}` : name;
    const documentation = schema.fields?.[name];

    return [
      {
        path,
        required: schema.required.includes(name),
        type: documentation?.type ?? child.kind,
        description: documentation?.description ?? '',
        values: describeDemoJsonSchema(child),
        references: demoJsonTokenReferences(child)
      },
      ...demoJsonFields(child, path)
    ];
  });

  if (schema.additional) {
    const path = `${prefix || '$'}[key]`;

    rows.push({
      path,
      required: false,
      type: 'Record value',
      description: 'Value for each application-defined key.',
      values: describeDemoJsonSchema(schema.additional),
      references: demoJsonTokenReferences(schema.additional)
    });
    rows.push(...demoJsonFields(schema.additional, path));
  }

  return rows;
}

/**
 * Create an illustrative JSON value, without inventing defaults or serializing Angular-only values.
 * @param schema - Value schema used to select valid primitive values and required fields.
 * @returns A structural example, or undefined when required values cannot be represented in JSON.
 */
export function demoJsonExample(schema: DemoValueSchema): DemoValue {
  if (schema.kind === 'object' && schema.example !== undefined) return schema.example;

  switch (schema.kind) {
    case 'literal':
      return schema.value;
    case 'enum':
      return ['solid', 'md', 'primary', '1'].find((candidate) => schema.values.includes(candidate)) ?? schema.values[0];
    case 'boolean':
      return true;
    case 'number':
      return 1;
    case 'string':
      return 'example';
    case 'null':
    case 'unknown':
      return null;
    case 'unsupported':
    case 'undefined':
      return undefined;
    case 'union': {
      const preferred = [...schema.choices.filter((choice) => choice.kind === 'object' || choice.kind === 'array'), ...schema.choices];

      for (const choice of preferred) {
        const example = demoJsonExample(choice);

        if (example !== undefined) return example;
      }

      return undefined;
    }

    case 'array': {
      const item = demoJsonExample(schema.item);

      return item === undefined ? [] : [item];
    }

    case 'object': {
      const example: Record<string, DemoValue> = {};
      const names = [...new Set([...schema.required, ...Object.keys(schema.properties).slice(0, 4)])];

      for (const name of names) {
        const value = demoJsonExample(schema.properties[name]);

        if (value === undefined && schema.required.includes(name)) return undefined;

        if (value !== undefined) example[name] = value;
      }

      if (!names.length && schema.additional) {
        const value = demoJsonExample(schema.additional);

        if (value !== undefined) example['exampleKey'] = value;
      }

      return example;
    }
  }
}

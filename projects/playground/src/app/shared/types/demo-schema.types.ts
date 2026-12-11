import type { IDemoSchemaFieldDocumentation } from '@playground/interfaces/idemo-schema-field-documentation.interface';
import type { IDemoTokenReference } from '@playground/interfaces/idemo-token-reference.interface';
import type { DemoValue } from '@playground/types/demo.types';

export type DemoValueSchema = (
  | { kind: 'unknown' | 'string' | 'number' | 'boolean' | 'null' | 'undefined' | 'unsupported' }
  | { kind: 'literal'; value: string | number | boolean }
  | { kind: 'enum'; values: readonly (string | number)[] }
  | { kind: 'union'; choices: readonly DemoValueSchema[] }
  | { kind: 'array'; item: DemoValueSchema; unique?: boolean }
  | {
      kind: 'object';
      properties: Readonly<Record<string, DemoValueSchema>>;
      required: readonly string[];
      additional?: DemoValueSchema;
      fields?: Readonly<Record<string, IDemoSchemaFieldDocumentation>>;
      example?: DemoValue;
    }
) & { reference?: IDemoTokenReference };

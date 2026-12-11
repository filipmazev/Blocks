/** Declaration documentation attached to one field in a JSON object schema. */
export interface IDemoSchemaFieldDocumentation {
  /** Original TypeScript field type, including named configuration contracts. */
  type: string;
  /** JSDoc description, including documented defaults and omission behavior. */
  description: string;
}

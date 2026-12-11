import { readFile } from 'node:fs/promises';
import path from 'node:path';

import ts from 'typescript';

/** Build static configuration references from the same schemas and descriptions used by the workbench. */
export async function loadDemoJsonReferences(root, catalog) {
  const moduleUrl = async (relative, replacements = []) => {
    let source = await readFile(path.join(root, relative), 'utf8');
    for (const [before, after] of replacements) source = source.replace(before, after);
    const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
    return `data:text/javascript;base64,${Buffer.from(output).toString('base64')}`;
  };
  const schemas = await moduleUrl('projects/playground/src/app/generated/demo-stories/constants/demo-schemas.constants.ts');
  const registry = await moduleUrl('projects/playground/src/app/generated/demo-stories/constants/demo-stories.constants.ts', [
    ["import * as schemas from './demo-schemas.constants';", `const schemas = await import(${JSON.stringify(schemas)});`]
  ]);
  const [
    { DEMO_STORIES },
    { demoJsonFields, demoJsonExample, describeDemoJsonSchema, demoJsonTokenReferences, demoTokenReferenceHref },
    { validateDemoValue }
  ] = await Promise.all([
    import(registry),
    import(await moduleUrl('projects/playground/src/app/shared/helpers/demo-json-guide.helpers.ts')),
    import(await moduleUrl('projects/playground/src/app/shared/helpers/demo-validation.helpers.ts'))
  ]);
  const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const referenceLinks = (references) =>
    references.map((reference) => `<a href="${escape(demoTokenReferenceHref(reference))}">Browse ${escape(reference.label)}</a>`).join(' · ');
  const allowedValues = (field) => `${escape(field.values)} ${referenceLinks(field.references ?? [])}`;
  const references = new Map();
  for (const entry of catalog) {
    const story = DEMO_STORIES[entry.id];
    const properties = story?.properties.filter((property) => property.editor === 'json' && property.schema) ?? [];
    if (!properties.length || references.has(entry.readme)) continue;
    const sections = properties.map((property) => {
      const fields = demoJsonFields(property.schema);
      const defaults = property.defaultValue;
      const hasExampleData = typeof defaults === 'object' && defaults !== null && Object.keys(defaults).length > 0;
      const example = hasExampleData ? defaults : demoJsonExample(property.schema);
      const validExample = example !== undefined && !validateDemoValue(example, property.schema, property.binding);
      const rows = fields
        .map(
          (field) =>
            `<tr><th scope="row"><code>${escape(field.path)}</code></th><td>${field.required ? 'Required in this object shape' : 'Optional'}</td><td><code>${escape(field.type)}</code><p>${allowedValues(field)}</p></td><td>${escape(field.description || 'See the component usage examples for behavior.')}</td></tr>`
        )
        .join('\n');
      return `<details><summary>${escape(property.binding)} — ${escape(property.type)}</summary>
<p>${escape(property.description)}</p><p><strong>Accepted value:</strong> ${escape(describeDemoJsonSchema(property.schema))} ${referenceLinks(demoJsonTokenReferences(property.schema))}</p>
<p><strong>Default:</strong> <code>${escape(property.defaultExpression)}</code></p>
${validExample ? `<p>Structure example: sample values illustrate the shape and are not a complete defaults object.</p><pre class="playground-code-block" tabindex="0" aria-label="${escape(property.binding)} JSON example"><code class="language-json">${escape(JSON.stringify(example, null, 2))}</code></pre>` : '<p>Required Angular templates, callbacks and class instances cannot be represented as JSON. Use the Angular examples for those values.</p>'}
${rows ? `<table tabindex="0" aria-label="${escape(property.binding)} JSON fields"><caption>Nested fields. [] identifies array items and [key] identifies record entries. Union alternatives may require different fields.</caption><thead><tr><th scope="col">Field</th><th scope="col">Requirement</th><th scope="col">Type and allowed values</th><th scope="col">Purpose and defaults</th></tr></thead><tbody>${rows}</tbody></table>` : ''}
</details>`;
    });
    references.set(
      entry.readme,
      `<h2>JSON configuration reference</h2>
<p>These fields and examples come from the public declarations used by the Playground validator. JSON requires double quotes and supports no comments, trailing commas, templates, callbacks or undefined. Omit optional object fields; an empty optional editor omits the entire value. Expand a configuration below to inspect nested fields and allowed values. Use its component Playground to copy an example or try changes.</p>
${sections.join('\n')}`
    );
  }
  return references;
}

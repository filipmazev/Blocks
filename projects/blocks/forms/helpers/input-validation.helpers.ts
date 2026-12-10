import { IInputValidationError } from '@forms/interfaces/iinput-validation-error.interface';

/**
 * Read native constraint feedback and apply every schema pattern without mutating regular expressions.
 *
 * @param editor - Rendered native editor whose constraints have already been bound.
 * @param patterns - All patterns required by the schema; empty arrays impose no pattern constraint.
 * @returns Field feedback errors; Angular schemas and validators remain responsible for form validity.
 */
export function inputValidationErrors(editor: HTMLInputElement | HTMLTextAreaElement, patterns: readonly RegExp[]): readonly IInputValidationError[] {
  const validity = editor.validity;
  const value = editor.value;
  const errors: IInputValidationError[] = [];

  if (validity.valueMissing) errors.push({ kind: 'required' });

  if (validity.badInput) errors.push({ kind: 'parse' });

  if (validity.typeMismatch) errors.push({ kind: editor.type === 'email' ? 'email' : 'url' });

  if (validity.rangeUnderflow) errors.push({ kind: 'min', context: { min: editor.getAttribute('min') } });

  if (validity.rangeOverflow) errors.push({ kind: 'max', context: { max: editor.getAttribute('max') } });

  if (validity.stepMismatch) errors.push({ kind: 'step', context: { step: editor.getAttribute('step') } });

  if (value && editor.minLength >= 0 && value.length < editor.minLength) errors.push({ kind: 'minLength', context: { minLength: editor.minLength } });

  if (value && editor.maxLength >= 0 && value.length > editor.maxLength) errors.push({ kind: 'maxLength', context: { maxLength: editor.maxLength } });

  if (value && patterns.some((pattern) => !new RegExp(pattern.source, pattern.flags).test(value))) errors.push({ kind: 'pattern' });

  return errors;
}

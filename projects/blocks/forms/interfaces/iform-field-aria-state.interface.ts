/** Accessible field state supplied by the owning form-field shell to a registered control. */
export interface IFormFieldAriaState {
  /** Whether the shell is currently displaying a validation error. */
  invalid: boolean;
  /** Whether the shell or control requires a value; does not install a validator. */
  required: boolean;
}

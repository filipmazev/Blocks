import { ValidationError } from '@angular/forms/signals';

/** Native editor feedback with parameters consumed by the shared validation-message resolver. */
export interface IInputValidationError extends ValidationError {
  /** Optional native constraint parameters, such as a bound or required length. */
  context?: Record<string, unknown>;
}

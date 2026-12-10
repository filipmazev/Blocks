/** Native virtual keyboard layout hints. */
export type InputMode = '' | 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
/** Native capitalization hints; explicit inputs override type-based defaults. */
export type InputAutocapitalize = 'off' | 'none' | 'on' | 'sentences' | 'words' | 'characters';
/** Native virtual keyboard action-key hints. */
export type InputEnterKeyHint = 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send';
/** Result of an explicitly requested clipboard write; never includes the copied value. */
export type InputCopyResult = 'success' | 'error';

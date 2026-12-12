import { CodeLanguage } from '@playground/types/common.types';

export interface ICodeFile {
  title: string;
  path: string;
  language: CodeLanguage;
  /** Live source code. ComponentInfo resolves an omitted value from the generated snippet at this path. */
  content?: string;
}

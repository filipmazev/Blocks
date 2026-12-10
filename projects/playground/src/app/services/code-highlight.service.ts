import { Injectable } from '@angular/core';

import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';
import scss from 'highlight.js/lib/languages/scss';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';

/** Highlights examples before their first paint, using the same languages as generated documentation. */
@Injectable({ providedIn: 'root' })
export class CodeHighlightService {
  constructor() {
    hljs.registerLanguage('bash', bash);
    hljs.registerLanguage('json', json);
    hljs.registerLanguage('scss', scss);
    hljs.registerLanguage('typescript', typescript);
    hljs.registerLanguage('xml', xml);
  }

  public highlight(code: string, language: string): string {
    return hljs.highlight(code, { language, ignoreIllegals: true }).value;
  }
}

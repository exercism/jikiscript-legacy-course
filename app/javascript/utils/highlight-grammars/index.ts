// The website's version of this file lists every language Exercism supports.
// The legacy course only highlights JavaScript in its console logger, so only
// the grammars it needs are listed here.
import type { LanguageFn } from 'highlight.js'

export type Grammar = {
  load: () => Promise<{ default: LanguageFn }>
  requires?: string[]
}

export const grammars: Record<string, Grammar> = {
  javascript: { load: () => import('highlight.js/lib/languages/javascript') },
  plaintext: { load: () => import('highlight.js/lib/languages/plaintext') },
}

export const aliases: Record<string, string> = {
  js: 'javascript',
  text: 'plaintext',
  txt: 'plaintext',
}

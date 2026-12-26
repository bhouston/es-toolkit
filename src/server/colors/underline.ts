import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Underlined text. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.underline('hello'));
 * @ensures plain: implies(!text.includes('\x1b[24m'), result === '\x1b[4m' + text + '\x1b[24m')
 * @ensures framed: result.startsWith('\x1b[4m') && result.endsWith('\x1b[24m')
 */
export function underline(text: string): string {
  return wrapAnsi('\x1b[4m', '\x1b[24m', text);
}

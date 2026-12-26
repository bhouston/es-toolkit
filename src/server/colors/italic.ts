import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Italic text. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.italic('hello'));
 * @ensures plain: implies(!text.includes('\x1b[23m'), result === '\x1b[3m' + text + '\x1b[23m')
 * @ensures framed: result.startsWith('\x1b[3m') && result.endsWith('\x1b[23m')
 */
export function italic(text: string): string {
  return wrapAnsi('\x1b[3m', '\x1b[23m', text);
}

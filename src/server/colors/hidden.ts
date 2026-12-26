import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Hides text from rendering while keeping it selectable. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.hidden('hello'));
 * @ensures plain: implies(!text.includes('\x1b[28m'), result === '\x1b[8m' + text + '\x1b[28m')
 * @ensures framed: result.startsWith('\x1b[8m') && result.endsWith('\x1b[28m')
 */
export function hidden(text: string): string {
  return wrapAnsi('\x1b[8m', '\x1b[28m', text);
}

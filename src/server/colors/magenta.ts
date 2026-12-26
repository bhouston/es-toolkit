import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Magenta foreground. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.magenta('hello'));
 * @ensures plain: implies(!text.includes('\x1b[39m'), result === '\x1b[35m' + text + '\x1b[39m')
 * @ensures framed: result.startsWith('\x1b[35m') && result.endsWith('\x1b[39m')
 */
export function magenta(text: string): string {
  return wrapAnsi('\x1b[35m', '\x1b[39m', text);
}

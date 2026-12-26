import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Swaps the foreground and background colors. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.inverse('hello'));
 * @ensures plain: implies(!text.includes('\x1b[27m'), result === '\x1b[7m' + text + '\x1b[27m')
 * @ensures framed: result.startsWith('\x1b[7m') && result.endsWith('\x1b[27m')
 */
export function inverse(text: string): string {
  return wrapAnsi('\x1b[7m', '\x1b[27m', text);
}

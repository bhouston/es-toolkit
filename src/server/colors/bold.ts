import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Bold text. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.bold('hello'));
 * @ensures plain: implies(!text.includes('\x1b[22m'), result === '\x1b[1m' + text + '\x1b[22m')
 * @ensures framed: result.startsWith('\x1b[1m') && result.endsWith('\x1b[22m')
 */
export function bold(text: string): string {
  return wrapAnsi('\x1b[1m', '\x1b[22m', text);
}

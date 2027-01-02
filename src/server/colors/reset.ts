import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Resets every style and color set up to this point. Wraps text with the ANSI reset code.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.reset('hello'));
 * @ensures plain: implies(!text.includes('\x1b[0m'), result === '\x1b[0m' + text + '\x1b[0m')
 * @ensures framed: result.startsWith('\x1b[0m') && result.endsWith('\x1b[0m')
 */
export function reset(text: string): string {
  return wrapAnsi('\x1b[0m', '\x1b[0m', text);
}

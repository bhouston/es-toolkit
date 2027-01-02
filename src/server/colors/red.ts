import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Red foreground. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.red('error'));
 * @ensures plain: implies(!text.includes('\x1b[39m'), result === '\x1b[31m' + text + '\x1b[39m')
 * @ensures framed: result.startsWith('\x1b[31m') && result.endsWith('\x1b[39m')
 */
export function red(text: string): string {
  return wrapAnsi('\x1b[31m', '\x1b[39m', text);
}

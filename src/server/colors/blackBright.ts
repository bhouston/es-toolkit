import { wrapAnsi } from './_internal/wrapAnsi.ts';

/**
 * Bright black (gray) foreground. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.blackBright('hello'));
 * @ensures plain: implies(!text.includes('\x1b[39m'), result === '\x1b[90m' + text + '\x1b[39m')
 * @ensures framed: result.startsWith('\x1b[90m') && result.endsWith('\x1b[39m')
 */
export function blackBright(text: string): string {
  return wrapAnsi('\x1b[90m', '\x1b[39m', text);
}

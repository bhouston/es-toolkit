import { wrapAnsiBg } from './_internal/wrapAnsiBg.ts';

/**
 * Magenta background. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.bgMagenta('hello'));
 * @ensures plain: implies(!text.includes('\x1b[49m') && !text.includes('\n'), result === '\x1b[45m' + text + '\x1b[49m')
 * @ensures framed: result.startsWith('\x1b[45m') && result.endsWith('\x1b[49m')
 */
export function bgMagenta(text: string): string {
  return wrapAnsiBg('\x1b[45m', '\x1b[49m', text);
}

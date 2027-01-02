import { wrapAnsiBg } from './_internal/wrapAnsiBg.ts';

/**
 * Bright blue background. Wraps text with ANSI codes.
 *
 * @param text - The text to style.
 * @returns The styled text.
 *
 * @example
 * import { colors } from 'es-toolkit/server';
 *
 * console.log(colors.bgBlueBright('hello'));
 * @ensures plain: implies(!text.includes('\x1b[49m') && !text.includes('\n'), result === '\x1b[104m' + text + '\x1b[49m')
 * @ensures framed: result.startsWith('\x1b[104m') && result.endsWith('\x1b[49m')
 */
export function bgBlueBright(text: string): string {
  return wrapAnsiBg('\x1b[104m', '\x1b[49m', text);
}

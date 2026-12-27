/**
 * Compiles text into a function, as `new Function(...args)` does.
 *
 * The function that it returns runs text that nothing has checked. A checker that trusts this
 * declaration assumes that the compiled text replaces no built-in object, function or method.
 */
export declare function compileFunction(...args: string[]): Function;

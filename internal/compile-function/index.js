// Compiles text into a function. This is the one place of es-toolkit that runs text as code.
// It is a package of its own, so that a checker of es-toolkit reads its declaration and not this body.
export function compileFunction(...args) {
  // oxlint-disable-next-line typescript/no-implied-eval -- compiling the template into a function is the feature
  return new Function(...args);
}

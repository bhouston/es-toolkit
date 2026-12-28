# Theorem on src/math

Run from the repository root. The study used Node 26.3.0 and isolated tooling.

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --ignore-scripts theoremts-cli@0.11.0 theoremts@0.11.0
export PATH="$tools/node_modules/.bin:$PATH"
node study/check.mjs
node study/check.mjs --negative
node study/check.mjs --explore
VERBOSE=1 node study/check.mjs --round --negative
VERBOSE=1 node study/check.mjs --round --rename --negative
VERBOSE=1 node study/check.mjs --round --rename
```

The runner selects the implementation signature and body of each function, omits overloads, includes direct math helpers where needed and injects one contract into a temporary file. Theorem reads it statically. This does not type-check or build the package.

The default run requires a successful output obligation for each of six functions. The negative run demands a counterexample for each false postcondition. Exploration and round probes print diagnostics and allow failures.

The original round passes even with ensures(false) under satisfiable inputs value = precision = 0. Check the callee ensures output for Math.round. Renaming only the declaration to toolkitRound restores rejection. This case is excluded from the six.

Real-number identities can fail for JavaScript numbers. For example, lerp(1e20, 1, 1) returns 1 via its special case, while 1e20 + (1 - 1e20) * 1 evaluates to 0.

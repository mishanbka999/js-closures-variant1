const fibonacci = require("./fibonacci");
const memoize = require("./memoize");

const fastFib = memoize(fibonacci);

console.time("Without memoize");

console.log(
    fibonacci(40)
);

console.timeEnd("Without memoize");

console.time("With memoize");

console.log(
    fastFib(40)
);

console.timeEnd("With memoize");
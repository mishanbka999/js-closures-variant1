const memoize =
    require("../src/memoize");

let calls = 0;

const sum = memoize((a, b) => {

    calls++;

    return a + b;
});

sum(1, 2);
sum(1, 2);

console.log(calls === 1);
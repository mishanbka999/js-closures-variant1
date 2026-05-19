const createCounter =
    require("./src/counterFactory");

const createLimitedCounter =
    require("./src/limitedCounter");

const createStepCounter =
    require("./src/stepCounter");

const memoize =
    require("./src/memoize");

console.log("COUNTER:");

const counter = createCounter(10);

counter.increment();

console.log(counter.get());

counter.reset();

console.log(counter.get());

console.log("\nLIMITED COUNTER:");

const limited =
    createLimitedCounter(0, 3);

limited.increment();
limited.increment();
limited.increment();
limited.increment();

console.log(limited.get());

console.log("\nSTEP COUNTER:");

const step =
    createStepCounter(5);

step.increment();
step.increment();

console.log(step.get());

console.log("\nMEMOIZE:");

const square = memoize(x => {

    console.log("Calculating...");

    return x * x;
});

console.log(square(5));
console.log(square(5));
const createCounter =
    require("../src/counterFactory");

const counter = createCounter(5);

counter.increment();

console.log(counter.get() === 6);

counter.decrement();

console.log(counter.get() === 5);

counter.reset();

console.log(counter.get() === 5);
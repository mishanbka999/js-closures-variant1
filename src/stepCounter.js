function createStepCounter(step = 1) {

    let count = 0;

    return {

        increment() {
            count += step;
        },

        decrement() {
            count -= step;
        },

        get() {
            return count;
        }
    };
}

module.exports = createStepCounter;
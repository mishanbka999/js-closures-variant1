function createLimitedCounter(min, max) {

    let count = min;

    return {

        increment() {

            if (count < max) {
                count++;
            }
        },

        decrement() {

            if (count > min) {
                count--;
            }
        },

        get() {
            return count;
        }
    };
}

module.exports = createLimitedCounter;
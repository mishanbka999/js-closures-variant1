/**
 * Створення лічильника
 * @param {number} initial
 */
function createCounter(initial = 0) {

    let count = initial;

    return {

        increment() {
            count++;
        },

        decrement() {
            count--;
        },

        get() {
            return count;
        },

        reset() {
            count = initial;
        }
    };
}

module.exports = createCounter;
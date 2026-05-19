function memoizeExpiring(fn, ttlMs) {

    const cache = {};

    return function(...args) {

        const key = JSON.stringify(args);

        const now = Date.now();

        if (
            cache[key] &&
            now - cache[key].time < ttlMs
        ) {
            return cache[key].value;
        }

        const result = fn(...args);

        cache[key] = {
            value: result,
            time: now
        };

        return result;
    };
}

module.exports = memoizeExpiring;

export function debounce(fn, delay) {
    let timeoutId;

    const debouncedFunction = function (...args) {
        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            fn(...args);
        }, delay);
    };

    debouncedFunction.cancel = function () {
        clearTimeout(timeoutId);
    };

    return debouncedFunction;
}

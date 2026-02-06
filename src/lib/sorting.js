
/**
 * Interactive Merge Sort Generator
 * Yields pairs [a, b] for comparison.
 * Expects user to pass -1 (a < b) or 1 (a > b) back.
 */
export function* mergeSort(items) {
    if (items.length <= 1) {
        return items;
    }

    items = shuffle(items);

    const middle = Math.floor(items.length / 2);
    const left = items.slice(0, middle);
    const right = items.slice(middle);

    // Recursively sort left and right
    // We must use yield* to delegate to the recursive calls
    const sortedLeft = yield* mergeSort(left);
    const sortedRight = yield* mergeSort(right);

    return yield* merge(sortedLeft, sortedRight);
}

function* merge(left, right) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while (leftIndex < left.length && rightIndex < right.length) {
        // Yield the pair to the external controller
        // The controller (React component) will return the result of the choice
        // -1 means left is 'better' (or whatever criteria), 1 means right is better
        // You handle the semantics of -1/1 in the UI
        const choice = yield [left[leftIndex], right[rightIndex]];

        // For "better", we usually want the winner to come first in the sorted list?
        // Or if we are sorting ascending, the "smaller" comes first.
        // Let's assume standard sort: -1 means a < b (a comes first).
        if (choice <= 0) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }

    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

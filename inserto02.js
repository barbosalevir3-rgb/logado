function insertionSort(arr) {
for (let i = 1; i < arr.length; i++) {
let current = arr[i];
let j = i - 1;

// Shift elements of the sorted portion to the right
while (j >= 0 && arr[j] > current) {
arr[j + 1] = arr[j];
j--;
}

// Insert the current element into its correct position
arr[j + 1] = current;
}
return arr;
}

// Example usage
const array = [5, 3, 6, 1, 4];
console.log("Original Array:", array);
console.log("Sorted Array:", insertionSort(array));
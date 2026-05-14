// Function that finds the lowest index
// where a number should be inserted
function getIndexToIns(arr, num) {

  // Sort the array in ascending order
  arr.sort((a, b) => a - b);

  // Find the first index where num is
  // less than or equal to the current value
  const index = arr.findIndex((currentValue) => num <= currentValue);

  // If findIndex returns -1,
  // num is larger than all elements,
  // so return the array length
  return index === -1 ? arr.length : index;
}

// Examples
console.log(getIndexToIns([1, 2, 3, 4], 1.5)); // 1
console.log(getIndexToIns([20, 3, 5], 19));    // 2
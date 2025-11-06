/**
 * This pattern uses pointers to position in an array
 * and moving these pointers to the middle, end or begining based on some
 * criteria.
 */

/**
 * Problem 1 -> write a function named sumZero which takes a sorted array
 * and checks if two numbers sum to zero, if so return array of the two number * and if not return undefined
 */

/**
 * this solution works like that as the array is sorted.
 * checking if the right pointer value is less than
 * left sided value eliminates the false positive cases like
 * when zeros so that's why the condition doesn't include (<=)
 */
function sumZero(arr: number[]) {
  let left = arr[0];
  let right = arr.length - 1;
  while (left < right) {
    if (arr[left] + arr[right] === 0) {
      return [arr[left], arr[right]];
    } else if (arr[left] + arr[right] > 0) {
      right -= 1;
    } else {
      left += 1;
    }
  }
}
console.log("sum zero", sumZero([-1, -2, 0, 1, 2, 3, 4, 5]));

/**
 * Problem2 -> create a function called countUniqueValues() which accepts
 * a sorted array and returns the count of unique values inclusing negative ones.
 */

/**
 * the one added to the counter is for the first item in the array which
 * is always unique.
 */

function countUniqueValues(arr: number[]) {
  //handle edge case when array is empty
  if (!arr.length) {
    return 0;
  }
  //create pointers and counter tracker
  let i = 0;
  let counter = 0;
  //loop over the array and check
  for (let j = 1; j < arr.length; j++) {
    if (arr[i] !== arr[j]) {
      counter++;
      i = j;
    }
  }
  return counter + 1;
  //if the first pointer value is equal to the second pointer value don't increment the counter
  //else move the first pointer to the place of the second pointer and continue till the end of the array
}

console.log("count unique", countUniqueValues([1, 1, 1, 2, 3, 3, 4]));

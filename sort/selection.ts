// it is not widely used, it is useful when writing to memory is a concern
// as swapping only happens in the end of the iteration.
/**
 * selection sorting acts by starting at a specific position in the array(index of the loop).
 * it compares the minimum value with each item in the array looking for the smallest value.
 * when it finds the minimalist value in the current iteration, it swaps it with the position started with.
 */

import { swap } from "./swap";

/**
 * time complexity is BigO(n**2) in all cases.
 * space complexity of this function is big O(1)
 */
function selectionSort(arr: number[]) {
  // loop over the array
  for (let i = 0; i < arr.length; i++) {
    // we need to keep tracking of the smallest value in each iteration.
    // by default, it is the starting point which is i
    let minimum: number = i;
    // for each iteration in the i loop over all items which comes after it.
    for (let j = i + 1; j < arr.length; j++) {
      // check if the cuurent item is smaller than the minimum value
      // if true update the minimum value to j
      if (arr[j] < arr[minimum]) {
        minimum = j;
      }
    }
    // at the end of the iteration of i swap the minimum with the i
    // only if the i is not equal to the minimum
    if (i !== minimum) {
      console.log("items to swap", arr[i], arr[minimum]);
      swap(arr, i, minimum);
      console.log("array after swapping", arr);
    }
  }
}

const selectionSorted = selectionSort([3, 5, 2, 4, 1]);
console.log(selectionSorted);

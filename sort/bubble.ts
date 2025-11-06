import { swap } from "./swap";

// Not widely used, but it performs as good as the inseetion sorting if data is nearly sorted.

/**
 * Bubble sort acts by doing comparison between each two items and bubbles up the largest
 * numeric value to the top.
 */

/**
 * loop over the array starting from i = length down to zero
 * so that we can use the i to define j as it will be set to the length of i-1
 * this makes sure that we decrement number of comparisons by 1 on each iteration.
 */

/**
 * time complexity is BigO(n) in best case where the array is nearly sorted.
 * time complexity is BigO(n**2) in worst case.
 * time complexity is BigO(n**2) in average case.
 */
function bubbleSort(arr: number[]) {
  // loop over the array starting from i=length downto 0
  for (let i = arr.length; i > 0; i--) {
    // inner loop starts from 0 upto  j<i-1
    for (let j = 0; j < i - 1; j++) {
      console.log(arr[j], arr[j + 1]);
      //compare j to the j+1
      //if j > j+1 swap
      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
      }
    }
    console.log("one round completed!!");
  }
  return arr;
}

// const sortedArray = bubbleSort([39, 45, 9, 20]);

// console.log(sortedArray);

/**
 * bubble sort could be optimized for cases when we have nearly sorted array
 * in this case, we don't need to continue swapping when in fact no swapping can be made.
 * so when we stop swapping, we know that the array is sorted.
 */

/**
 * time complexity of this function is big O(n)
 */
function optimizedBubbleSort(arr: number[]) {
  let isSwappingStopped: boolean;
  for (let i = arr.length; i > 0; i--) {
    isSwappingStopped = true;
    for (let j = 0; j < i - 1; j++) {
      console.log(arr[j], arr[j + 1]);
      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
        isSwappingStopped = false;
      }
    }
    if (isSwappingStopped) break;
  }
  return arr;
}

const optimizedSortedArray = optimizedBubbleSort([8, 1, 2, 3, 4, 5, 6, 7]);
console.log(optimizedSortedArray);

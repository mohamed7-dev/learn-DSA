/**
 * quick sorting depends on the same concept from the merge sorting
 * which is the fact that array of one or zero items is always sorted.
 * it works by selecting an element called (pivot) this element will be
 * compared with other elements in the array. if it's bigger the smaller
 * item will come to left of the pivot and if not the item will be to the right
 * this way we always know that the position of the pivot is correct.
 * this process runs recursively untill we decompose the array into one item.
 */

import { swap } from "./swap";

/**
 * pivot helper function is used to keep tracking of how many items
 * need to come before the pivot. it's also reponsible for doing the swap.
 * it must return the pivotIndex which represents the count of items before the pivot.
 * the function needs to be passed pivot position which is preferably the media and
 * the end of the array meant to compare pivot against its items.
 */

const pivot = (arr: number[], start: number = 0, end: number) => {
  let pivot = arr[start];
  // this variable tracks the new position of the pivot
  // after moving the smaller items in front of the pivot.
  let pivotIndex = start;
  for (let i = start + 1; i <= end; i++) {
    if (pivot > arr[i]) {
      // increment the pivot index
      pivotIndex++;
      // swap the smaller item to the position of the pivotIndex
      swap(arr, pivotIndex, i);
    }
  }
  // swap the pivot we started with to the pivotIndex
  swap(arr, start, pivotIndex);
  return pivotIndex;
};

/**
 * the idea of the quick sort is to call the pivot function to return
 * pivotIndex at which the pivot is positioned.
 * then the function calls itself on the left subarray and the right subarray.
 * the base case is when right and left are equal this means the array is decomposed only
 * to one item.
 * this algorithm unlike merge sort manipulates the same array without creating new ones.
 */
/**
 * time complexity is n log (n) in the best case;
 * time complexity is n log (n) in the average case;
 * time complexity is BigO(n**2) in the worst case;
 * the worst case arises when we pick the pivot as the minimum or the maximum
 * as in this case we need to decompose O(n) and do comparison O(n) this sums up to the O(n**2).
 * to avoid this always pick a random number or the median.
 * space complexity is BigO(log n);
 */
const quickSort = (
  arr: number[],
  left: number = 0,
  right: number = arr.length - 1
) => {
  // base case
  // if the left and the right are not equal keep recursing.
  if (left < right) {
    // call the pivot helper to get the pivotIndex
    let pivotIndex = pivot(arr, left, right);
    // call the function recursively on the left side
    // without touching the pivot item(it is always sorted)
    quickSort(arr, left, pivotIndex - 1);
    // call the function recursively on the right side
    quickSort(arr, pivotIndex + 1, right);
  }
  return arr;
};
const quickSorted = quickSort([-1, -100, 4, 8, 2, 1]);
console.log(quickSorted);

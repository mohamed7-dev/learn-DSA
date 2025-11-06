//Binary Searching is a divide and conquer example.
/**
 * Binary searching is a more time efficient way of searching a sorted iterable
 * which eliminates half the items at each iteration.
 * data needs to be sorted.
 */

/**
 * BIG O(log n)  -> array of 16 items would take only 4 rounds.
 * best scenario -> BIG O(1)
 */

/**
 * Note
 * the second condition in the while loop handles the edge case
 * when the item is not in the array, in this case the loop will go forever
 * and the left will surpass the right and the middle, at this time we need
 * to stop the iteration so we add left < right
 */
function binarySearch(arr: number[], val: number) {
  //create pointers
  //loop over the array as long as the item in the middle !== val and left < right
  //check if the val comes after the middle, move the left pointer where the middle is
  //and if it is before, move the right pointer where the middle is.
  //update the middle index.
  //check if the val === arr[middle] and if so return the middle index and if not return -1.

  let left = 0;
  let right = arr.length - 1;
  let middle = Math.ceil((left + right) / 2);
  while (arr[middle] !== val && left < right) {
    if (val > arr[middle]) {
      left = middle + 1;
    } else if (val < arr[middle]) {
      right = middle - 1;
    }
    middle = Math.ceil((left + right) / 2);
  }
  if (arr[middle] === val) return middle;
  if (arr[middle] !== val) return -1;
}
console.log("binary", binarySearch([1, 2, 5, 9, 10, 20, 30], 1));

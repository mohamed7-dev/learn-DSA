// useful when data is nearly sorted

/**
 * insertion sorting acts by inserting an item in the correct spot then breaking the loop.
 * as time goes the array will be left half sorted.
 * this algorithm works in reverse meaning that in each iteration the item will be
 * compared with other items before it.
 */

/**
 * time complexity is BigO(n) in best case where the array is nearly sorted.
 * time complexity is BigO(n**2) in worst case.
 * time complexity is BigO(n**2) in average case.
 * space complexity of this function is big O(1)
 */
const insertionSort = (arr: number[]) => {
  // loop over the array with pointer i+1
  // this is because, the insertion algo works backward
  for (let i = 1; i < arr.length; i++) {
    // keep tracking the current value (will be inserted)
    let current = arr[i];
    // keep looping over other items as long as they are in the scope.
    // the scope is that the current item in the inner loop is smaller than the current.
    // if so insert current after j and break the loop.
    let j = i - 1;
    for (j; j >= 0 && arr[j] > current; j--) {
      // the loop keeps going if the item in j is > the current item being inserted.
      // the logic is to elevate the larger value [j] to the top which is [j+1]
      arr[j + 1] = arr[j];
    }
    // if the loop breaks, it means that the item in j is now smaller than the current
    // so it makes sense to place the current after the j which is [j+1]
    arr[j + 1] = current;
    console.log("array after insertion", arr);
  }
  return arr;
};

const insertionSorted = insertionSort([2, 1, 9, 76, 4]);
console.log(insertionSorted);

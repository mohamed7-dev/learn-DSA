// this is widely used and time efficient.

/**
 * merging sort is a process of splitting, sorting and merging arrays.
 * the idea is to first split the array into two arrays, then split each array recursively
 * untill we get array of one item or an empty array.
 * second, compare each two arrays then sort and finally merge them back.
 * this process happens recursively until we compose the array up again.
 */

/**
 * in order for this algo to work we need to implement a merging function
 * which takes two sorted arrays as parameters.
 * loops over each item in each array once so the BigO needs to be (n+m)
 * it must return sorted merged array.
 * time complexity of this function is big O(n+m).
 */
const merge = (arr1: number[], arr2: number[]) => {
  const mergedArr: number[] = [];
  // track the position of each pointer of each array
  let i = 0;
  let j = 0;
  // the condition is to keep looping as long as
  // both of the arrays has items
  while (i < arr1.length && j < arr2.length) {
    // where ever we find the smaller value
    // we increment the i or j depending on where did we find
    // the smallest value. for instance if the smallest value is
    // in the arr1 the i will be incremented and the j will remain at
    // the same position.
    console.log("comparing", arr1[i], arr2[j]);
    if (arr1[i] < arr2[j]) {
      mergedArr.push(arr1[i]);
      i++;
    } else {
      mergedArr.push(arr2[j]);
      j++;
    }
  }
  // once we exhaust one array, push in all the values from the other array.
  while (i < arr1.length) {
    console.log("exhaused j adding items", arr1[i]);
    mergedArr.push(arr1[i]);
    i++;
  }
  while (j < arr2.length) {
    console.log("exhaused i adding items", arr2[j]);
    mergedArr.push(arr2[j]);
    j++;
  }
  return mergedArr;
};
// const mergedValues = merge([0, 4], [6, 30]);
// console.log(mergedValues);

/**
 * time complexity is BigO(n log(n)) in best, average and worst cases.
 * the log(n) part represents the decomposing of the array
 * for instance if an array has 8 items the steps to decompose it
 * is log = 8, the log is base 2 so the steps are 3.
 * the n before the log(n) represents the number of steps to merge the two arrays.
 * the space complexity is BigO(n) as we are creating new arrays.
 */
/**
 * the implementation of the algo relies on recursion
 * so that the array is broken into half in each iteration
 * of the function returning an array of one item.
 * then the merge function will run to return sorted merged array.
 */
const mergeSort = (arr: number[]): number[] => {
  // any recursive function has two parts the base case and the function
  // base case here is to stop the recursion when the arr.length <= 1
  if (arr.length <= 1) return arr;
  // to split an array we need to find mid point, then calculating the left and right.
  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);
  return merge(mergeSort(left), mergeSort(right));
};
const sortedValues = mergeSort([0, 6, 4, 30]);
console.log(sortedValues);

/**
 * Linear searching is the simplest way of looking up a string or an array
 * by looping over any iterable data structure and checking if a char or sequence
 * exists or not.
 * in JS there are built in functions to deal with linear searching such as
 * indexof() | find() | includes()
 */

/**
 * BIG O(n)
 * the best scenario is BIG O(1)
 */
function linearSearch(arr: string[], val: string) {
  //loop over the array
  //check if val exists and return the index
  //if not return -1
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) {
      return i;
    }
  }
  return -1;
}

console.log("linear search", linearSearch(["ahmed", "ali", "mohamed"], "ali"));

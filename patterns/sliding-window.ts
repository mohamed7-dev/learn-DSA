/**
 * This pattern is useful when we want to find a sequence in a string or array
 * which meets certain criteria so we create a window which either increases
 * or closes and a new window is created.
 */

/**
 * problem -> write a function called maxSubarraySum which accepts an array of numbers and n parameter and it should return the maximum sum of n consecutive numbers in the array.
 */

//Naive Implementation
function naiveMaxSubarraySum(arr: number[], n: number) {
  if (arr.length < n) {
    return null;
  }
  //create max variable to hold the data
  let max = -Infinity;
  //loop over the array until in consumes all items and there is no n numbers remaining
  //for each loop we need to loop over the other items n times and store the sum in temp variable
  //if the temp > max update the max
  for (let i = 0; i < arr.length - n + 1; i++) {
    let temp = 0;
    for (let j = 0; j < n; j++) {
      temp += arr[j + i];
    }
    max = Math.max(max, temp);
  }
  //return max
  return max;
}
console.log(
  "naive maxSubarraySum",
  naiveMaxSubarraySum([1, 2, 3, 4, 5, 6, 8, 2], 3)
);

function windowMaxSubarraySum(arr: number[], n: number) {
  if (arr.length < n) {
    return null;
  }
  let max = 0;
  let temp = 0;
  //loop over the n items in the array first to get the sum and update the max.
  //update the temp = max
  //then loop over the array and subtract the first number in the last iteration and add the last number in current iteration
  //check if temp > max and update max
  for (let i = 0; i < n; i++) {
    max += arr[i];
  }
  temp = max;
  for (let j = n; j < arr.length; j++) {
    temp = temp - arr[j - n] + arr[j];
    max = Math.max(temp, max);
  }
  return max;
}
console.log(
  "window maxSubarraySum",
  windowMaxSubarraySum([1, 2, 3, 4, 5, 6, 8, 2], 3)
);

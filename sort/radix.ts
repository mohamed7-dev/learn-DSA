/**
 * radix sort is not a comparison sorting, and it only works for integers
 * as it depends on place values of digits.
 */

/**
 * this algo works by creating 10 pockets representing decimal numbers
 * it loops number of times equal to the digits count of the largest number
 * on each iteration it loops over all numbers in the array and it adds the digit
 * in the ones place value to the corresponding pocket and the process repeats.
 */
const getDigit = (num: number, place: number) => {
  return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
};

const countDigits = (num: number) => {
  if (num === 0) return 1;
  return Math.floor(Math.log10(Math.abs(num))) + 1;
};

const getLongestNum = (arr: number[]) => {
  let max = 0;
  for (let i = 0; i < arr.length; i++) {
    max = Math.max(max, countDigits(arr[i]));
  }
  return max;
};

/**
 * radix sort time complexity is better than any other sorting algo as
 * comparison algo best case is O(n log n).
 * time complexity best case is O(n*max) where n is the array length
 * and max is the count of digits in the largest number.
 * time complexity average case is O(n*max)
 * time complexity worst case is O(n*max) (arguably)
 * space complexity is O(n+max)
 */
const radixSort = (nums: number[]) => {
  // get the longest number digits
  let max = getLongestNum(nums);
  // loop max times
  for (let i = 0; i < max; i++) {
    const flatArray: number[] = [];
    // create 10 buckets from 0-9
    let buckets: number[][] = Array.from({ length: 10 }, () => []);
    for (let j = 0; j < nums.length; j++) {
      // get digit at the i place value
      let digit = getDigit(nums[j], i);
      // add the digit to its corresponding bucket
      buckets[digit].push(nums[j]);
    }
    // flatten the two dimensional array
    nums = flatArray.concat(...buckets);
  }
  return nums;
};

const radixSorted = radixSort([23, 345, 5467, 12, 2345, 9852]);
console.log(radixSorted);

/**
 * Recursion means a function calling itself with different inputs.
 * recursion depends on the calling stack, so basically every call will
 * be added at the top of the calling stack and when it returns it will
 * be removed.
 * Any recursive function needs two essential components:
 * 1. the base case which represents the stopping point of the recursion.
 * 2. the different inputs passed to the recursive function.
 */

function countDown(num: number) {
  //base case
  if (num <= 0) {
    console.log("done");
    //we must return otherwise the function will stuck in inifinite loop
    return;
  }
  console.log(num);

  //different inputs
  num--;
  countDown(num);
}
console.log("count down", countDown(3));

/**
 * this recursive function depends on the calling stack
 * in the first call -> it returns 3 + sumRange(2) -> should wait
 *                                     second call -> 2 + sumRange(1) -> should wait
 *                                                        third call  -> 1
 * when sumRange(1) called it hits the base case so it returns and it's removed from the stack.
 */

function sumRange(num: number): number {
  //base case
  if (num === 1) return 1;
  //recursive call(different inputs)
  return num + sumRange(num - 1);
}
console.log("sum range", sumRange(3));

/**
 * factorial is the number written as 4! which is the multiples of this number
 * down to 1 -> 4*3*2*1
 */
function factorial(num: number): number {
  if (num === 1) return 1;
  return num * factorial(num - 1);
}
console.log("recursive factorial", factorial(4));

/**
 * problem -> collect odd numbers using recursion
 */

/**
 * Helper Method
 * it's a function which calls itself from within another function
 * that isn't recursive.
 * it solves the issue of emptying the array each time the function is called.
 */
function collectOddNumbers(arr: number[]) {
  let oddsArray: number[] = [];
  const helper = (input: number[]) => {
    //base case
    if (input.length < 1) {
      return [];
    }
    if (input[0] % 2 !== 0) {
      oddsArray.push(input[0]);
    }
    helper(input.slice(1));
  };
  helper(arr);
  return oddsArray;
}
console.log(
  "collect odds helper",
  collectOddNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9])
);

/**
 * Pure Recursion Method
 * each time function is called, oddsArray will be set to []
 * but using concat method, we can preserve previous items.
 * methods like concat, slice or spread operator don't mutate the arrays.
 */

function collectOddNumbersPure(arr: number[]): number[] {
  const oddsArray: number[] = [];
  //base case
  if (arr.length < 1) return [];

  if (arr[0] % 2 !== 0) {
    oddsArray.push(arr[0]);
  }
  return oddsArray.concat(collectOddNumbersPure(arr.slice(1)));
}
console.log(
  "collect odds pure",
  collectOddNumbersPure([1, 2, 3, 4, 5, 6, 7, 8, 9])
);

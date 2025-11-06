/**
 * frequency pattern is used when we want to compare two arrays or objects
 * based on some criteria.
 * This pattern makes the bigO(n) instead of bigO(n ** 2)
 */

/**
 * problem1: write a function called same that takes two arrays,
 * each item in the first array must be squared in the other one,
 *  making sure the frequency is the same.
 */

/**
 * this is a naive implementation of the algorithm
 * as time complexity is big o(n ** 2).
 * indexOf is itself a loop and it's nested.
 */
const sameNaive = (arr1: number[], arr2: number[]) => {
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (const item of arr1) {
    const indexOfSquared = arr2.indexOf(item ** 2);
    if (indexOfSquared === -1) {
      return false;
    } else {
      arr2.splice(indexOfSquared, 1);
    }
  }
  return true;
};

const result = sameNaive([1, 2, 2, 3], [1, 4, 9, 4]);
console.log("Naive Solution: ", result);

/**
 * this algorithm uses frequency counter pattern.
 * looping multiple times does not mean bigO(n ** 2) as it's not nested array
 * in this case the time complexity would be bigO(n).
 */
type FrequencyCounter = {
  [key: string]: number;
};
function sameFrequencyCounter(arr1: number[], arr2: number[]) {
  if (arr1.length !== arr2.length) {
    return false;
  }
  //this is a frequency counter
  let frequencyCounter1: FrequencyCounter = {};
  let frequencyCounter2: FrequencyCounter = {};
  for (let item of arr1) {
    frequencyCounter1[item] = (frequencyCounter1[item] || 0) + 1;
  }
  for (let item of arr2) {
    frequencyCounter2[item] = (frequencyCounter2[item] || 0) + 1;
  }
  for (let key in frequencyCounter1) {
    if (!(Number(key) ** 2 in frequencyCounter2)) {
      return false;
    }
    if (frequencyCounter1[key] !== frequencyCounter2[Number(key) ** 2]) {
      return false;
    }
  }
  return true;
}

console.log(
  "Frequency Counter: ",
  sameFrequencyCounter([1, 2, 2, 3], [1, 4, 9, 4])
);
console.log(
  "Frequency Counter: ",
  sameFrequencyCounter([1, 2, 2, 3], [1, 4, 9])
);

/**
 * Problem2: given two strings, write a function to determine if the second
 * string is an anagram of the first. an anagram is a word, phrase or a name
 * formed by re-arranging the letters of another such as cinema and iceman.
 */
const anagram = (str1: string, str2: string) => {
  if (str1.length !== str2.length) {
    return false;
  }
  const str1Frequency: FrequencyCounter = {};
  for (let letter of str1) {
    str1Frequency[letter]
      ? (str1Frequency[letter] += 1)
      : (str1Frequency[letter] = 1);
  }

  for (let letter of str2) {
    if (!str1Frequency[letter]) {
      return false;
    } else {
      str1Frequency[letter] -= 1;
    }
  }
  return true;
};
console.log("Anagram: ", anagram("cinema", "iceman"));
console.log("Anagram: ", anagram("cinema", "icman"));

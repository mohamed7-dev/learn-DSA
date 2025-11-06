/**
 * BIG O(n**2).
 * best scenario -> BIG O(1**2)
 */
function naiveStringSearch(long: string, short: string) {
  let count = 0;
  // loop over the long string
  for (let i = 0; i < long.length; i++) {
    for (let j = 0; j < short.length; j++) {
      // check if the item in the long === short[0]
      // if not break the short string looping.
      if (short[j] !== long[j + i]) {
        break;
      }
      // if so keep looping over the short string and the long string untill
      // a match is found and increment the counter variable
      if (j === short.length - 1) {
        count++;
      }
    }
  }

  return count;
}

const matchesCount = naiveStringSearch("i love html, css, js and css.", "html");
console.log(matchesCount);

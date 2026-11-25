/*
Background - the Collatz Conjecture:

Imagine you are given a positive integer, n, then:
- if n is even, calculate: n / 2
- if n is odd, calculate: 3 * n + 1

Repeat until your answer is 1. The Collatz conjecture states that performing
this operation repeatedly, you will always eventually reach 1.

You can try creating Collatz sequences with this kata. For further information,
see the wiki page.

Now! Your task:
Given an array of positive integers, return the integer whose Collatz sequence is the longest.

Example: longestCollatz([2, 4, 3])===3;

Explanation: The Collatz sequence for 2 has a length of 1, the sequence for 4
has a length of 2, and the sequence for 3 has a length of 7. So from our array,
the integer 3 is the one with the longest Collatz sequence.

Hence, your function should return 3.

Note:
There may be more than one answer, i.e. two or more integers produce the longest
Collatz sequence, because they happen to have sequences of the same length. In this case,
your function should return the integer that appears first in the array.

Example:

Given an array: [2, 5, 32], both 5 and 32 have Collatz sequences of length 5.
These are also the longest sequences from our array.

In this case, our function returns 5, because 5 comes before 32 in our array.


*/

function longestCollatz(inputArray) {
  let long = 0;
  let first = inputArray[0];
  for(let start of inputArray){
    let n = start;
    let count = 1;
    while(n !== 1){
      if(n % 2 === 0){
        n = n / 2;
      }
      else{
        n = 3 * n + 1;
      }
      count++;
    }
    if(count > long){
      long = count;
      first = start;
    }
  }
  return first;
}

/*  For each number in the array, run the Collatz rules (even → halve, odd → triple + 1)
    until you hit 1, counting each step. Keep track of which starting number produced
    the most steps. Return that number.
*/

/*
  let longest = 0;
  let winner = inputArray[0];

Two trackers: longest stores the highest step count seen so far (starts at 0),
and winner stores which number produced it (defaults to the first element so there's
always something to return).

  for (const start of inputArray) {

Loops over every number in the array. Each one gets a full Collatz sequence computed.

    let n = start;
    let count = 1;

n is the working copy of the current number (we mutate it, so start stays intact).
count starts at 1 because the starting number itself is step 1.

    while (n !== 1) {
      if (n % 2 === 0) {
        n = n / 2;
      } else {
        n = 3 * n + 1;
      }
      count++;
    }

The core loop. Repeatedly applies the Collatz rule to n until it reaches 1.
Each iteration increments count, so when the loop ends, count equals the total
length of that sequence.

    if (count > longest) {
      longest = count;
      winner = start;
    }
  }

After the inner loop finishes, compare this sequence's length to the best so far.
If it's longer, update both trackers.

  return winner;
}

After all numbers have been tested, return the one that produced the longest sequence.

Example: longestCollatz([3, 7, 13]) → 13 wins because its sequence (13→40→20→10→5→16→8→4→2→1)
has 10 steps, longer than 3's (8 steps) or 7's (17 steps... actually 7 wins). The function just
picks whichever count was highest.
*/
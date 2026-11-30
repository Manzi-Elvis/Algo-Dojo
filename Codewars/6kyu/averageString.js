/*
You are given a string of numbers between 0-9. Find the average
of these numbers and return it as a floored whole number (ie: no
decimal places) written out as a string. Eg:

"zero nine five two" -> "four"

If the string is empty or includes a number greater than 9, return "n/a"

*/
function averageString(str) {
  const nums = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]
  if(!str) return "n/a";
  const arr = str.split(" ")
  if(arr.some(word => !nums.includes(word))){
    return "n/a"
  }
  
  const sum = arr.reduce((total, word) => {
    return total + nums.indexOf(word);
                                    
  }, 0);
  const avg = Math.floor(sum / arr.length);
  return nums[avg]
}

/*
Basic Tests
averageString("zero nine five two") should return "four"
averageString("four six two three") should return "three"
averageString("one two three four five") should return "three"
averageString("five four") should return "four"
averageString("zero zero zero zero zero") should return "zero"
averageString("one one eight one") should return "two"
averageString("") should return "n/a"
*/
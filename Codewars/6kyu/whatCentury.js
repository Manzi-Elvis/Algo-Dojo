/*
Return the century of the input year. The input will always
be a 4 digit string, so there is no need for validation.

Examples
"1999" --> "20th"
"2011" --> "21st"
"2154" --> "22nd"
"2259" --> "23rd"
"1124" --> "12th"
"2000" --> "20th"
Strings     Algorithms     Date Time
*/

// function whatCentury(year){
//   const cent = {
//     "20th" : "1999",
//     "21st" : "2011",
//     "22nd" : "2154",
//     "23rd" : "2259",
//     "12th" : "1124"
//   }
//   return Object.entries(cent).find(([key, val]) => Number(val) === year)?.[0]
// }

function whatCentury(yr) {
  const cent = Math.ceil(yr / 100);
  const suff = cent % 100 >= 11 && cent % 100 <= 13 ? "th" : cent % 10 === 1 ? "st" : cent % 10 === 2 ? "nd" : cent % 10 === 3 ? "rd" : "th";
  return `${cent}${suff}`
}
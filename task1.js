// Задача 1: Two cube sums
// https://www.codewars.com/kata/55fd4919ce2a1d7c0d0000f3

function hasTwoCubeSums(n) {
  const ways = [];
  
  for (let a = 1; a * a * a < n; a++) {
    const a3 = a * a * a;
    
    for (let b = a + 1; a3 + b * b * b <= n; b++) {
      if (a3 + b * b * b === n) {
        ways.push([a, b]);
        if (ways.length >= 2) return true;
      }
    }
  }
  
  return false;
}
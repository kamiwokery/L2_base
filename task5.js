// Задача 5: Primes in numbers
// https://www.codewars.com/kata/54d512e62a5e54c96200019e
// Разложение числа на простые множители

function primeFactors(n) {
  let result = "";
  let temp = n;
  
  // Делим на 2
  let count = 0;
  while (temp % 2 === 0) {
    temp /= 2;
    count++;
  }
  if (count > 0) {
    result += count === 1 ? "(2)" : `(2**${count})`;
  }
  
  // Делим на нечётные числа
  for (let i = 3; i * i <= temp; i += 2) {
    count = 0;
    while (temp % i === 0) {
      temp /= i;
      count++;
    }
    if (count > 0) {
      result += count === 1 ? `(${i})` : `(${i}**${count})`;
    }
  }
  
  // Если осталось простое число
  if (temp > 1) {
    result += `(${temp})`;
  }
  
  return result;
}
// Задача 4: Find the missing term in an Arithmetic Progression
// https://www.codewars.com/kata/52de553ebb55d1fca3000371
// Найти пропущенный элемент в арифметической прогрессии

function findMissing(sequence) {
  const first = sequence[0];
  const last = sequence[sequence.length - 1];
  const step = (last - first) / sequence.length;
  
  for (let i = 0; i < sequence.length; i++) {
    const expected = first + step * i;
    if (sequence[i] !== expected) {
      return expected;
    }
  }
}
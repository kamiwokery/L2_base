// Задача 6: WeIrD StRiNg CaSe
// https://www.codewars.com/kata/52b757663a95b11b3d00062d
// Чередование регистра букв в словах

function toWeirdCase(string) {
  return string
    .split(' ')
    .map(word => 
      word
        .split('')
        .map((char, index) => 
          index % 2 === 0 
            ? char.toUpperCase() 
            : char.toLowerCase()
        )
        .join('')
    )
    .join(' ');
}
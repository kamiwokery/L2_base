// Задача 3: What century is it?
// https://www.codewars.com/kata/52fb87703c1351ebd200081f
// Преобразование года в век с правильным английским суффиксом

function whatCentury(year) {
  const num = parseInt(year);
  const century = Math.ceil(num / 100);
  
  // Исключения: 11th, 12th, 13th
  if (century >= 11 && century <= 13) return century + "th";
  
  const last = century % 10;
  if (last === 1) return century + "st";
  if (last === 2) return century + "nd";
  if (last === 3) return century + "rd";
  return century + "th";
}
// Задача 9: Split Strings
// https://www.codewars.com/kata/515de9ae9dcfc28eb6000001
// Разбиение строки на пары символов

function solution(str) {
  const result = [];
  
  for (let i = 0; i < str.length; i += 2) {
    const pair = str[i] + (str[i + 1] || "_");
    result.push(pair);
  }
  
  return result;
}
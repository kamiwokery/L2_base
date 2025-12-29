// Задача 16: Array Helpers
// https://www.codewars.com/kata/525d50d2037b7acd6e000534
// Добавление методов к прототипу массива

Array.prototype.square = function() {
  return this.map(x => x * x);
};

Array.prototype.cube = function() {
  return this.map(x => x * x * x);
};

Array.prototype.sum = function() {
  return this.reduce((acc, val) => acc + val, 0);
};

Array.prototype.average = function() {
  if (this.length === 0) return NaN;
  return this.sum() / this.length;
};

Array.prototype.even = function() {
  return this.filter(x => x % 2 === 0);
};

Array.prototype.odd = function() {
  return this.filter(x => x % 2 !== 0);
};
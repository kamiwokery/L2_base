// Задача: Is the array circularly sorted?
// Проверка, является ли массив циклически отсортированным

function isCircleSorted(arr) {
  let violations = 0;
  
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > arr[(i + 1) % arr.length]) {
      violations++;
    }
    if (violations > 1) return false;
  }
  
  return true;
}
// Задача 17: Function Cache
// https://www.codewars.com/kata/525481903700c1a1ff0000e1
// Создание функции-кеша

function cache(func) {
  const cacheMap = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cacheMap.has(key)) {
      return cacheMap.get(key);
    }
    
    const result = func.apply(this, args);
    cacheMap.set(key, result);
    
    return result;
  };
}
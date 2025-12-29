// Задача: N-th Longest String
// Функция называется longest

function longest(arr, n) {
  const items = arr.map((str, i) => ({ str, i }));
  
  items.sort((a, b) => {
    const lenDiff = b.str.length - a.str.length;
    return lenDiff !== 0 ? lenDiff : a.i - b.i;
  });
  
  return items[n - 1].str;
}
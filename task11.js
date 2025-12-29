// Задача 11: Extract the domain name from a URL
// https://www.codewars.com/kata/514a024011ea4fb54200004b
// Извлечение доменного имени из URL

function domainName(url) {
  return url
    .replace('http://', '')
    .replace('https://', '')
    .replace('www.', '')
    .split('.')[0];
}
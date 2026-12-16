/*
 * Реалізувати getRandomInt(min, max) для цілих меж min <= max.
 * Результат – випадкове ціле число, включно з обома межами.
 * Перевірка: кілька викликів для 1..10, 40..50 і 1..100.
 */
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

if (require.main === module) {
  console.log('1..10:', getRandomInt(1, 10), getRandomInt(1, 10));
  console.log('40..50:', getRandomInt(40, 50), getRandomInt(40, 50));
  console.log('1..100:', getRandomInt(1, 100), getRandomInt(1, 100));
}

module.exports = getRandomInt;

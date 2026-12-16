/*
 * Реалізувати greetByName(msg, name).
 * Результат поєднує повідомлення та ім'я через кому і пробіл.
 * Перевірка: greetByName('Hi', 'John') повертає 'Hi, John'.
 */
function greetByName(msg, name) {
  return `${msg}, ${name}`;
}

if (require.main === module) {
  console.log(greetByName('Hi', 'John')); // Очікувано: 'Hi, John'
}

module.exports = greetByName;

/*
 * Реалізувати sumBigIntegers(numStr1, numStr2).
 * Аргументи – десяткові рядки; результат – сума типу BigInt.
 * Перевірка: два значення '9007199254740991' дають 18014398509481982n.
 */
function sumBigIntegers(numStr1, numStr2) {
  return BigInt(numStr1) + BigInt(numStr2);
}

if (require.main === module) {
  console.log(sumBigIntegers('9007199254740991', '9007199254740991')); // Очікувано: 18014398509481982n
}

module.exports = sumBigIntegers;

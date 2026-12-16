const getRandomInt = require('./base/getRandomInt');
const greetByName = require('./base/greetByName');
const sumBigIntegers = require('./base/sumBigIntegers');

console.log('Домашнє завдання 14');

/*
 * Завдання 1. Показати префіксний і постфіксний ++ та --.
 * Вивести результат виразу і значення змінної після кожного кроку.
 */
console.log('\n--- Завдання 1: Інкремент та декремент ---');
let i = 10;
console.log('Початкове значення i:', i);
console.log('i++ -> вираз повернув:', i++, '| значення i після операції:', i);
console.log('++i -> вираз повернув:', ++i, '| значення i після операції:', i);
console.log('i-- -> вираз повернув:', i--, '| значення i після операції:', i);
console.log('--i -> вираз повернув:', --i, '| значення i після операції:', i);

/*
 * Завдання 2. Почати з myTest = 20 і послідовно показати +=, -=, *=, /=, %=.
 * Після кожної дії вивести нове значення. Для віднімання використати ASCII -=.
 */
console.log('\n--- Завдання 2: Складене присвоєння ---');
let myTest = 20;
console.log('Початкове myTest:', myTest);

myTest += 10;
console.log('Після myTest += 10:', myTest);

myTest -= 5;
console.log('Після myTest -= 5:', myTest);

myTest *= 2;
console.log('Після myTest *= 2:', myTest);

myTest /= 5;
console.log('Після myTest /= 5:', myTest);

myTest %= 3;
console.log('Після myTest %= 3:', myTest);

/*
 * Завдання 3. Зберегти Math.PI, округлити 89.279, обчислити 3 ** 5,
 * створити випадкове навчальне ціле число 0..10 включно.
 */
console.log('\n--- Завдання 3: Обʼєкт Math та піднесення до степеня ---');
const myPi = Math.PI;
const myRound = Math.round(89.279);
const myPow = 3 ** 5;
const myRandom = Math.floor(Math.random() * 11);

console.log('myPi:', myPi);
console.log('myRound (89.279):', myRound); // 89
console.log('myPow (3 ** 5):', myPow); // 243
console.log('myRandom (0..10 включно):', myRandom);

/*
 * Завдання 4. Створити рядок товару, прибрати крайові пробіли,
 * знайти підрядок та створити опис шаблонним літералом.
 * Додати приклади trim, includes, slice або replaceAll.
 */
console.log('\n--- Завдання 4: Робота з рядками ---');
const rawProduct = '   Смартфон Apple iPhone 15 Pro   ';
const normalizedName = rawProduct.trim();
const position = normalizedName.indexOf('iPhone');
const hasWord = normalizedName.includes('Pro');
const replacedName = normalizedName.replaceAll(' ', '-');
const shortSlice = normalizedName.slice(0, 8);
const description = `Товар: "${normalizedName}" | Код: ${replacedName} | Категорія: ${shortSlice}`;

console.log('Початковий рядок:', `"${rawProduct}"`);
console.log('Після trim():', `"${normalizedName}"`);
console.log('Індекс підрядка "iPhone":', position);
console.log('Наявність слова "Pro" (boolean):', hasWord);
console.log('Після replaceAll():', replacedName);
console.log('Фінальне повідомлення:', description);

/*
 * Завдання 5. Порівняти результати 0 || 10 і 0 ?? 10.
 */
console.log('\n--- Завдання 5: Оператори || та ?? ---');
const logicalDefault = 0 || 10;
const nullishDefault = 0 ?? 10;

console.log('0 || 10 =', logicalDefault); // 10
console.log('0 ?? 10 =', nullishDefault); // 0

/*
 * Завдання 6. Перевірка функцій з папки base
 */
console.log('\n--- Завдання 6: Функції з папки base ---');
console.log('getRandomInt(1, 10):', getRandomInt(1, 10), '(очікувано ціле 1..10)');
console.log('getRandomInt(40, 50):', getRandomInt(40, 50), '(очікувано ціле 40..50)');
console.log('getRandomInt(1, 100):', getRandomInt(1, 100), '(очікувано ціле 1..100)');

const greeting = greetByName('Hi', 'John');
console.log("greetByName('Hi', 'John'):", greeting, "| Очікувано: 'Hi, John'");

const bigSum = sumBigIntegers('9007199254740991', '9007199254740991');
console.log("sumBigIntegers('9007199254740991', '9007199254740991'):", bigSum, '| Очікувано: 18014398509481982n');

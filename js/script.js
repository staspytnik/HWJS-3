// Вивести result в консоль. Перевірити тип змінної result= 5+5+’5’.
let result = 5 + 5 + "5";
console.log(result);
console.log(typeof result);

//Створіть змінну email з вашою електронною адресою. Напишіть скрипт, який перевіряє чи містить змінна email символ @ і рахує загальну кількість символів. Результат виведіть в консоль.
let myEmail = "ggmavpa8@gmail.com";
console.log(myEmail.includes("@"));
console.log(myEmail.length);

//Записати в окремих змінних кожне слово: My, name, is. Поєднати всі слова в змінну fullName. До змінної fullName додати ‘Viktor’. fullName вивести в консоль.
let a = "My";
let b = "name";
let c = "is";
let fullName = `${a} ${b} ${c} `;
console.log(fullName.padEnd(17, "Victor"));

//Створіть змінну userName з ім’ям користувача і змінну payment з сумою до оплати. За допомогою шаблонного рядка виведіть на екран через alert повідомлення на прикладі цього: «Дякуємо, Олександро! До сплати 300 гривень»
let userName = "Стас";
let payment = 300;
let message = `Дякуємо, ${userName}! До сплати ${payment} гривень`;
console.log(alert(message));

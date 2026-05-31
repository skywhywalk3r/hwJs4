const field1 = "Привіт"; 
const field2 = "Світ";

if (field1.trim() !== "" && field2.trim() !== "") {
    console.log("Обидва поля заповнені");
} else {
    console.log("Не всі поля заповнені");
}

const num=7;
const num2=5;

const sum = num + num2;

if (sum > 10) {
    console.log("Сума більша за 10");
} else {
    console.log("Сума менше або дорівнює 10");
}

const text = "Я вивчаю JavaScript на практиці.";

if (text.includes("JavaScript")) {
    console.log("Текст містить слово JavaScript");
} else {
    console.log("Текст не містить слово JavaScript");
}


const number = 15;

if (number > 10&& number < 20) {
    console.log("Число знаходиться між 10 та 20");
} else {
    console.log("Число не знаходиться між 10 та 20");
}

const name = "Gleb";
const email = "mgleb830@gmail.com";
const password = "123456";

const isNameValid = name.length >= 3;
const hasAt = email.includes("@");
const isEmailValid = password.length >= 6;

if (isNameValid && isEmailValid && isPasswordValid) {
    console.log("Перенаправлення на сторінку");
} else {
    console.log("Помилка: Невірні дані");
} 

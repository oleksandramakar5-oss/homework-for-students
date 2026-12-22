/*
    Створення об'єкта:
    Створити об'єкт з ключами name, age, 
    а також вкладений об'єкт address з ключами city і street.
*/

const person = {
    name: "Олександр",
    age: 25,
    // Вкладений об'єкт з адресою
    address: {
        city: "Київ",
        street: "Хрещатик"
    }
};

console.log(person.address.city); // Київ

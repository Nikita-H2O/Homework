const positionLat = 10; // Текущее положение пользователя Lat по оси Х
const positionLong = 10; // Текущее положение пользователя Long по оси Y
const addressLat = 20; // Адрес назначения Lat по оси Х
const addressLong = 20; // Адрес назначения Long по оси Y

const x = addressLat - positionLat;
const y = addressLong - positionLong;

const distance = Math.sqrt(x ** 2 + y ** 2);
console.log(distance);

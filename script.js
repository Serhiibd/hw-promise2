function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}
const promises = [
  delayedPromise("Проміс 1", 1000),
  delayedPromise("Проміс 2", 2000),
  delayedPromise("Проміс 3", 1500),
  delayedPromise("Проміс 4", 500),
  delayedPromise("Проміс 5", 2500),
];

Promise.all(promises)
  .then((results) => {
    console.log("Усі проміси виконані");
    console.log(results);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });

function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Значення: ${value}, затримка: ${delay} мс`);
    }, delay);
  });
}

const promises2 = [
  randomDelay("Проміс 1"),
  randomDelay("Проміс 2"),
  randomDelay("Проміс 3"),
  randomDelay("Проміс 4"),
  randomDelay("Проміс 5"),
];

Promise.race(promises2)
  .then((result) => {
    console.log("Найшвидший проміс виконано!");
    console.log(result);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });

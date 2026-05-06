// const orders = [
//   {
//     id: 1,

//     customer: "Jhon",

//     items: [
//       { name: "Ноутбук", price: 50000, quantity: 1 },

//       { name: "Мышь", price: 1500, quantity: 2 },
//     ],
//   },

//   {
//     id: 2,

//     customer: "Alan",

//     items: [
//       { name: "Телефон", price: 30000, quantity: 1 },

//       { name: "Чехол", price: 1000, quantity: 3 },
//     ],
//   },

//   {
//     id: 3,

//     customer: "Jane",

//     items: [
//       { name: "Клавиатура", price: 2500, quantity: 1 },

//       { name: "Монитор", price: 12000, quantity: 1 },
//     ],
//   },
// ];

// var marketSum = 0
// for (var i = 0; i < orders.length; i++) {
//   var order = orders[i];
//   var sum = 0
//   console.log(order);
//   for (var j = 0; j < order.items.length; j++) {
//     var product = order.items[j];
//     console.log(product);

//     var price = product.price * product.quantity

//     sum = sum + price
//   }
//   marketSum = marketSum + sum
//   console.log('Сумма заказа ',order.customer,sum);

// }

// console.log('Обща сумма',marketSum);

// var  mass= [1,9,2,25,1543,66,2,90]

// console.log(Math.max(...mass));
// var  mass1= [6,3,2,25,43,66,21,90]

// console.log(Math.max(...mass1));
// var  mass2= [38,386,55,584,33,365,6886,333,565,53,11,5]

// console.log(Math.max(...mass2));

// _________________________________________________________________________

// const back = prompt("Введите цвет фона:");

// const backcolor = document.querySelector("#container");
// const text = document.querySelector(".backcolor");
// text.innerText = "Фон изменён на " + back;
// console.log(back);

// if (back === "красный") {
//   backcolor = backcolor.style.backgroundColor = "red";
// } else if (back === "синий") {
//   backcolor = backcolor.style.backgroundColor = "blue";
// } else if (back === "желтый") {
//   backcolor = backcolor.style.backgroundColor = "yellow";
// } else if (back === "") {
// } else if (back === "зеленый") {
//   backcolor = backcolor.style.backgroundColor = "green";
// } else if (back === "") {
//   text.innerText = "Ошибка введите корректный цвет!";
// }

// __________________________________________________________________________

// const color = prompt("Введите цвет светофора:");
// const colorStop = document.querySelector(".stop");
// const colorGo = document.querySelector(".go");
// if(color === 'красный') {
//     colorStop.style.backgroundColor = 'red';
// }else if(color === 'зеленый') {
//     colorGo.style.backgroundColor = 'green';
// }
//  __________________________________________________________________________

const blockElement = document.querySelector("#block");
const textElement = document.querySelector("#text");

blockElement.addEventListener("mousemove", (event) => {
  textElement.innerText = "x:" + event.offsetX + " y:" + event.offsetY;
});

// ___________________________________________________________________________

const plusButton = document.querySelector("#plus");
const minusButton = document.querySelector("#minus");
const resultElement = document.querySelector("#result");

let result = null;

plusButton.addEventListener("click", () => {
  if (result === null) {
    result = 0;
  } else {
    result++;
  }
  resultElement.innerText = result;
});
minusButton.addEventListener("click", () => {
  if (result === null) {
    result = 0;
  } else {
    result--;
  }
  resultElement.innerText = result;
});

// ____________________________________________________________________________
const inputColorElement = document.querySelector("#inputColor");
inputColorElement.addEventListener("input", (event) => {
  document.body.style.backgroundColor = event.target.value;
});

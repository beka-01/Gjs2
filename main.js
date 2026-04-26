const orders = [
  {
    id: 1,

    customer: "Jhon",

    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },

      { name: "Мышь", price: 1500, quantity: 2 },
    ],
  },

  {
    id: 2,

    customer: "Alan",

    items: [
      { name: "Телефон", price: 30000, quantity: 1 },

      { name: "Чехол", price: 1000, quantity: 3 },
    ],
  },

  {
    id: 3,

    customer: "Jane",

    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },

      { name: "Монитор", price: 12000, quantity: 1 },
    ],
  },
];


var marketSum = 0
for (var i = 0; i < orders.length; i++) {
  var order = orders[i];
  var sum = 0
  console.log(order);
  for (var j = 0; j < order.items.length; j++) {
    var product = order.items[j];
    console.log(product);

    var price = product.price * product.quantity

    sum = sum + price 
  }
  marketSum = marketSum + sum
  console.log('Сумма заказа ',order.customer,sum);
  
}

console.log('Обща сумма',marketSum);


var  mass= [1,9,2,25,1543,66,2,90]

console.log(Math.max(...mass));
var  mass1= [6,3,2,25,43,66,21,90]

console.log(Math.max(...mass1));
var  mass2= [38,386,55,584,33,365,6886,333,565,53,11,5]

console.log(Math.max(...mass2));



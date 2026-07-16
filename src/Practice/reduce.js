// counting = [10, 20, 30, 40];

// const total = counting.reduce((acc, currentValue) => {
//     return acc + currentValue;
// });

// console.log(total);

// 1st
// const numbers = [5, 10, 15];

// const total = numbers.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// }, 0);

// console.log(total);


// 2nd
// const prices = [100, 200, 300, 400];

// const total = prices.reduce((total, price) => {
//     return total + price;
// }, 0);

// console.log(total);

// 3rd

const products = [
    {
        name: "Samsung",
        price: 300000
    },
    {
        name: "Pixel",
        price: 180000
    },
    {
        name: "iPhone",
        price: 450000
    }
];

const total = products.reduce((total, product) => {
    return total + product.price;
}, 0);

console.log(total);
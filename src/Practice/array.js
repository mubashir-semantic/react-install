// const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

// console.log(colors[0]);
// console.log(colors[1]);
// console.log(colors.pop());

// const cities = ['Lahore', 'Karachi', 'Islamabad', 'Peshawar', 'Quetta'];
// cities.push("Faisalabad");

// console.log(cities);

// const numbers = [1, 2, 3, 4, 5];

// const doubledNumbers = numbers.map((number) => {
//     return number * 2;
// });
// console.log(doubledNumbers);


const mobiles = ['Samsung', 'Apple', 'Oppo', 'Vivo', 'Nokia'];

const filteredMobiles = mobiles.filter((mobile) => {
    return mobile.length === 5;
});

console.log(filteredMobiles);

const mobiles = ['Samsung', 'Apple', 'Oppo', 'Vivo', 'Nokia'];

mobiles[4] = 'Huawei';

console.log(mobiles);
const x = [5, 7, 8, 0];
const y = [9, 1, 6];
const z = [...x, ...y]

console.log(z);


const fruits = ['apple', 'banana', 'orange']; 
const extrafruits = [...fruits];

extrafruits.push('mango');

console.log(fruits)
console.log(extrafruits)

const allfruits = [...fruits, ...extrafruits]

console.log(allfruits)
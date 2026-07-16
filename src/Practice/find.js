// const numbers = [5, 10, 15, 20, 25];

// const number = numbers.find((number) => number > 12);

// console.log(number);

const students = [
    {
        id: 1,
        name: "Ali"
    },
    {
        id: 2,
        name: "Ahmed"
    },
    {
        id: 3,
        name: "Usman"
    }
];

const student = students.find((student) => student.id === 3);

console.log(student.name);


const users = [
    { name: "Ali", age: 20 },
    { name: "Ahmed", age: 25 },
    { name: "Usman", age: 18 }
];

const result = users.find((user) => user.age >= 21);

console.log(result);
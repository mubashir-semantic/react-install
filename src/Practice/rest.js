const student = {
    name: "Ali",
    age: 22,
    course: "BSCS",
    city: "Lahore"
};

const { age, ...info } = student;

console.log(info);
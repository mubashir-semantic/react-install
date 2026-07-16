// const names = [
//     "Ali",
//     "Ahmed",
//     "Usman",
//     "Ayan"
// ];

// const result = names.filter((name) => {
//     return name.startsWith("U");
// });

// console.log(result);

// Filter MObile
// const mobiles = [
//     {
//         brand: "Samsung",
//         price: 300000
//     },
//     {
//         brand: "iPhone",
//         price: 450000
//     },
//     {
//         brand: "Pixel",
//         price: 180000
//     }
// ];

// const result = mobiles.filter((mobile) => {
//     return mobile.price >= 300000;
// });

// console.log(result);  


// Filter Active Users
const users = [
    {
        name: "Ali",
        active: true
    },
    {
        name: "Ahmed",
        active: false
    },
    {
        name: "Usman",
        active: true
    }
];

const result = users.filter((user) => {
    return user.active === true;
});

console.log(result);
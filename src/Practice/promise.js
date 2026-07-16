const promise = new Promise((resolve, reject) => {
    let answer = false;
    if (answer) {
        resolve("Hello2");
    }
    else {
        reject("Error");
    }   
});

promise
.then (resolve => {
    console.log(resolve);
})
.catch (error => {
    console.log(error);
}
);



// Payment Check
const payment = new Promise((resolve, reject) => {
    let isPaid = false;
    if (isPaid) {
        resolve("Payment Successful");
    }
    else {
        reject("Payment Unsuccessful");
    }
});

payment
 .then (resolve => {
     console.log("Payment Result:", resolve);
 })
 .catch (error => {
     console.log("Payment Error:", error);
 }
 );

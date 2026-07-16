const promise = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Data Loaded");
    }, 5000);
});

async function getData() {

    const result = await promise;

    console.log(result);
}

getData();


const login = new Promise((resolve) => {

    resolve("Login Successful");

});

async function userLogin() {

    const result = await login;

    console.log(result);

}

userLogin();
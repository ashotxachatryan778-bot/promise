// Beginner Level
// Exercise 1 – Simple Promise
// Create a Promise that resolves with the message:
// "Promise resolved!"Print the result using .then().
// const promise = new Promise((resolve, reject) => {
//     resolve("Promise resolved!");
// });

// promise.then((result) => {
//     console.log(result);
// });
// Exercise 2 – Delayed Resolve
// Create a Promise that resolves after 3 seconds with:
// "Task completed."
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Task completed.");
//     }, 3000);
// });

// promise.then((result) => {
//     console.log(result);
// });
// Exercise 3 – Delayed Reject
// Create a Promise that rejects after 2 seconds with:
// "Something went wrong."Handle the error using .catch().
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject("Something went wrong.");
//     }, 2000);
// });

// promise
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });
// Exercise 4 – Even Number
// Create a function:
// checkEven(number)If the number is even, resolve:
// "The number is even."Otherwise reject:
// "The number is odd."
//function checkEven(number) {
//     return new Promise((resolve, reject) => {
//         if (number % 2 === 0) {
//             resolve("The number is even.");
//         } else {
//             reject("The number is odd.");
//         }
//     });


// checkEven(10)
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// checkEven(7)
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });
// });
// Exercise 5 – Age Verification
// Create:
// checkAge(age)If age is at least 18, resolve:
// "Access granted."Otherwise reject:
// "Access denied."
//  function checkAge(age) {
//     return new Promise((resolve, reject) => {
//         if (age >= 18) {
//             resolve("Access granted.");
//         } else {
//             reject("Access denied.");
//         }
//     });
// }

// checkAge(20)
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// checkAge(15)
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });
// Intermediate Level
// Exercise 6 – Login Simulation
// Create:

// login(username, password)If:
// username = "admin"
// password = "1234"resolve:
// "Login successful."Otherwise reject:
// "Invalid credentials."
// function login(username, password) {
//     return new Promise((resolve, reject) => {
//         if (username === "admin" && password === "1234") {
//             resolve("Login successful.");
//         } else {
//             reject("Invalid credentials.");
//         }
//     });
// }

// login("admin", "1234")
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// login("user", "1111")
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });
// Exercise 7 – Positive Number
// Create:

// isPositive(number)Resolve if the number is positive.
// Reject otherwise.
// function isPositive(number) {
//     return new Promise((resolve, reject) => {
//         if (number > 0) {
//             resolve("The number is positive.");
//         } else {
//             reject("The number is not positive.");
//         }
//     });
// }

// isPositive(8)
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// isPositive(-3)
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });
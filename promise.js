// // Beginner Level
// // Exercise 1 – Simple Promise
// // Create a Promise that resolves with the message:
// // "Promise resolved!"Print the result using .then().
// const promise = new Promise((resolve, reject) => {
//     resolve("Promise resolved!");
// });

// promise.then((result) => {
//     console.log(result);
// });
// // Exercise 2 – Delayed Resolve
// // Create a Promise that resolves after 3 seconds with:
// "Task completed."
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Task completed.");
//     }, 3000);
// });

// // promise.then((result) => {
// //     console.log(result);
// // });
// // Exercise 3 – Delayed Reject
// // Create a Promise that rejects after 2 seconds with:
// // "Something went wrong."Handle the error using .catch().
// const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject("Something went wrong.");
//     }, 2000);
// });

// // promise
// //     .then((result) => {
// //         console.log(result);
// //     })
// //     .catch((error) => {
// //         console.log(error);
// //     });
// // Exercise 4 – Even Number
// // Create a function:
// // checkEven(number)If the number is even, resolve:
// // "The number is even."Otherwise reject:
// // "The number is odd."
// function checkEven(number) {
//     return new Promise((resolve, reject) => {
//         if (number % 2 === 0) {
//             resolve("The number is even.");
//         } else {
//             reject("The number is odd.");
//         }
//     });
// }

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

// // Exercise 5 – Age Verification
// // Create:
// // checkAge(age)If age is at least 18, resolve:
// // "Access granted."Otherwise reject:
// // "Access denied."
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
// // Intermediate Level
// // Exercise 6 – Login Simulation
// // Create:

// // login(username, password)If:
// // username = "admin"
// // password = "1234"resolve:
// // "Login successful."Otherwise reject:
// // "Invalid credentials."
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
// // Exercise 7 – Positive Number
// // Create:

// // isPositive(number)Resolve if the number is positive.
// // Reject otherwise.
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

// const promise = new Promise((resolve, reject) => {
//     resolve("done ")

// })
// promise
//     .then((result) => {
//         console.log(result);

//     })
//     .catch((error) => {
//         console.log(error);

//     })
//     .finally(() => {
//         console.log("finally");

//     })

// const order = new Promise((resolve, reject) => {
//     const pizzaReady = false;
//     if (pizzaReady) {
//         resolve("pizza is ready")
//     } else {
//         reject("pizza is not ready")
//     }
// })

// order
//     .then((result) => {
//         console.log(result);

//     })
//     .catch((error) => {
//         console.log(error);

//     })



// fetch("https://jsonplaceholder.typicode.com/users/4")
//     .then(response => response.json())
//     .then(user => {
//         console.log(user.email);

//     })


// Վարժություն 1. Ստանալ մեկ օգտատեր
// Ստացեք id = 1 ունեցող օգտատիրոջ տվյալները և տպեք ամբողջ օբյեկտը։
// Endpoint
// /users/1
// fetch("https://jsonplaceholder.typicode.com/users/1")
//     .then(response => response.json())
//     .then(user => {
//         console.log(user);

//     })
// Վարժություն 2. Տպել միայն անունը
// Ստացեք id = 3 ունեցող օգտատիրոջ տվյալները և տպեք միայն.
// Name: Clementine Bauch
// fetch("https://jsonplaceholder.typicode.com/users/3")
//     .then(response => response.json())
//     .then(user => {
//         console.log(user.name);

//     })
// Վարժություն 3. Տպել բոլոր օգտատերերի անունները
// Ստացեք բոլոր օգտատերերին և forEach()-ով տպեք.
// Leanne Graham
// Ervin Howell
// fetch("https://jsonplaceholder.typicode.com/users/")
//     .then(response => response.json())
//     .then(users => {
//         users.forEach(users => {
//             console.log(users.name);

//         });
//     })


// Վարժություն 4. Քանի՞ օգտատեր կա
// Տպեք.
// Users count: 10
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response => response.json())
//     .then(users => {
//         console.log(users.length);

//     })
// Վարժություն 5. Բոլոր Post-ների վերնագրերը
// Ստացեք բոլոր posts-երը և տպեք միայն title-ները։
// fetch("https://jsonplaceholder.typicode.com/posts/")
//     .then(response => response.json())
//     .then(posts => {
//         posts.forEach(posts => {
//             console.log(posts.title);

//         });
//     })
// Վարժություն 6. Հաշվել Post-ների քանակը
// Տպեք.
// Total posts: 100
// fetch("https://jsonplaceholder.typicode.com/posts/")
//     .then(response => response.json())
//     .then(posts => {
//         console.log(posts.length);
//     })
// // Վարժություն 7. Ստանալ Todo-ները
// Endpoint
// /todosՏպեք բոլոր title-ները։

// fetch("https://jsonplaceholder.typicode.com/todos/")
//     // completed === true
//     .then(response => response.json())
//     .then(todos => {
//         todos.forEach(todos => {
//             console.log(todos.title);

//         });
// //     })
// Տպեք բոլոր title-ները։
// Վարժություն 8. Ավարտված Todo-ներ
// Տպեք միայն այն Todo-ները, որոնց

// // completed === true
// fetch("https://jsonplaceholder.typicode.com/todos/")
//     .then(response => response.json())
//     .then(todos => {
//         todos.forEach(todos => {
//             if (todos.completed === true) {
//                 console.log(todos.title)
//             }
//         });
//     })
// Վարժություն 9. Քանի՞ Todo է ավարտված
// Տպեք.
// Completed: 90
// fetch("https://jsonplaceholder.typicode.com/todos/")
//     .then(response => response.json())
//     .then(todos => {
//         const completed = todos.filter(todo => todo.completed === true)
//         console.log(completed.length);

//     });

// Վարժություն 10. Չավարտված Todo-ներ
// Տպեք միայն.
// completed === false
// fetch("https://jsonplaceholder.typicode.com/todos/")
//     .then(response => response.json())
//     .then(todos => {
//         todos.forEach(todos => {
//             if (todos.completed === false) {
//                 console.log(todos.completed)
//             }
//         });

//     })
// Վարժություն 11. Գտնել ամենաերկար title-ը
// Posts-ից գտնել ամենաերկար title-ը։
// fetch("https://jsonplaceholder.typicode.com/posts")
//     .then(response => response.json())
//     .then(posts => {

//         let longestTitle = posts[0];

//         posts.forEach(post => {

//             if (post.title.length > longestTitle.title.length) {
//                 longestTitle = post;
//             }

//         });

//         console.log(longestTitle.title);

//     });
// Վարժություն 12. Գտնել ամենակարճ title-ը
// Նույնը, բայց ամենակարճը։
// fetch("https://jsonplaceholder.typicode.com/posts")
//     .then(response => response.json())
//     .then(posts => {
//         let titleShort = posts[0];
//         posts.forEach(post => {
//             if (post.title.length < titleShort.title.length) {
//                 titleShort = post
//             }
//             console.log(titleShort.title);

//         });
//     })
// Վարժություն 13. Ֆիլտրել User ID-ով
// Ստացեք բոլոր posts-երը և տպեք միայն
// // userId = 3-ի posts-երը։
// fetch("https://jsonplaceholder.typicode.com/posts")
//     .then(response => response.json())
//     .then(posts => {
//         posts.forEach(posts => {
//             if (posts.userId === 3) {
//                 console.log(posts.title)
//             }
//         });
// })
// Վարժություն 14. Հաշվել User-ի Posts-երը
// Տպեք.
// User 5 has 10 posts
// fetch("https://jsonplaceholder.typicode.com/posts")
//     .then(response => response.json())
//     .then(posts => {

//         const userPosts = posts.filter(post => post.userId === 3);

//         userPosts.forEach(post => {
//             console.log(post.title);
//         });

//     });
// Վարժություն 15. Գտնել Comment-ների քանակը
// Endpoint
// /commentsՏպեք ընդհանուր քանակը։
// fetch("https://jsonplaceholder.typicode.com/comments")
//     .then(response => response.json())
//     .then(comments => {
//         console.log(comments.length);
//     });

// Վարժություն 16. Տպել բոլոր email-ները
// Ստացեք comments-ը և տպեք միայն.
// email
// fetch("https://jsonplaceholder.typicode.com/comments")
//     .then(response => response.json())
//     .then(comments => {
//         comments.forEach(comment => {
//             console.log(comment.email);

// });
// })
// Վարժություն 17. Գտնել ամենաերկար անունը
// Users-ից գտնել ամենաերկար name-ը։
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response => response.json())
//     .then(users => {

//         let longestUser = users[0];

//         users.forEach(user => {

//             if (user.name.length > longestUser.name.length) {
//                 longestUser = user;
//             }

//         });

//         console.log(longestUser.name);

//     });
// Վարժություն 18. Գտնել ամենաերկար ընկերության անունը
// Users-ից գտնել
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response => response.json())
//     .then(users => {
//         let longestCompany = users[0]
//         users.forEach(user => {
//             if (user.company.name.length > longestCompany.company.name.length) {
//                 longestCompany = user
//             }
//             console.log(longestCompany.company.name);

//         });
//     })
// company.name-ի ամենաերկար արժեքը։
// Վարժություն 19. Promise Chain
// Ստանալ User 1-ին։
// Տպել նրա անունը։
// Հետո ստանալ այդ օգտատիրոջ posts-երը։
// Տպել posts-երի քանակը։

// fetch("https://jsonplaceholder.typicode.com/users/1")
//     .then(response => response.json())
//     .then(user => {

//         console.log("User:", user.name);

//         return fetch("https://jsonplaceholder.typicode.com/posts?userId=" + user.id);

//     })
//     .then(response => response.json())
//     .then(posts => {

//         console.log("Posts:", posts.length);

//     });

// Վարժություն 20. Promise.all()
// Միաժամանակ ստանալ.
// /users
// /posts
// /todosև տպել.
// Users: 10
// Posts: 100
// Todos: 200
// Promise.all([
//     fetch("https://jsonplaceholder.typicode.com/users")
//         .then(response => response.json()),

//     fetch("https://jsonplaceholder.typicode.com/posts")
//         .then(response => response.json()),

//     fetch("https://jsonplaceholder.typicode.com/todos")
//         .then(response => response.json())
// ])
//     .then(([users, posts, todos]) => {

//         console.log("Users:", users.length);
//         console.log("Posts:", posts.length);
//         console.log("Todos:", todos.length);

//     })

// Վարժություն 21. Գտնել ամենաշատ post ունեցող user-ին

// Ստանալ users-ը։
// Ստանալ posts-ը։
// Հաշվել յուրաքանչյուր օգտատիրոջ posts-երի քանակը։
// Տպել այն օգտատիրոջ անունը, ով ամենաշատ posts ունի։
// Promise.all([
//     fetch("https://jsonplaceholder.typicode.com/users")
//         .then(response => response.json()),

//     fetch("https://jsonplaceholder.typicode.com/posts")
//         .then(response => response.json())
// ])
//     .then(([users, posts]) => {

//         let maxUser = users[0];
//         let maxPosts = 0;

//         users.forEach(user => {

//             const count = posts.filter(post => post.userId === user.id).length;

//             if (count > maxPosts) {
//                 maxPosts = count;
//                 maxUser = user;
//             }

//         });

//         console.log("User:", maxUser.name);
//         console.log("Posts:", maxPosts);

//     });

// Վարժություն 22. Ստանալ մեկ Post և նրա Comments-ը

// Ստանալ Post 5-ը։
// Այնուհետև ստանալ դրա comments-երը (/posts/5/comments)։
// // Տպել Post-ի վերնագիրը և comments-երի քանակը։
// fetch("https://jsonplaceholder.typicode.com/posts/5")
//     .then(response => response.json())
//     .then(post => {

//         console.log("Title:", post.title);

//         return fetch("https://jsonplaceholder.typicode.com/posts/5/comments");

//     })
//     .then(response => response.json())
//     .then(comments => {

//         console.log("Comments:", comments.length);

//     });
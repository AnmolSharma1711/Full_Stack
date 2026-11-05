// function memoize(fn) {
//     const cache = {};
//     return function (x,y){
//         const key = `${x},${y}`;
//         if (key in cache) {
//             console.log('Fetching from cache for', key);
//             return cache[key];
//         } else {
//             console.log('Computing result for', key);
//             const result = fn(x,y);
//             cache[key] = result;
//             return result;
//         }
//     }
// }

// const add = memoize(function (x,y) {
//     return x + y;
// });

// console.log(add(1, 2)); 

// Factorial function with memoization
// function memoize(fn) {
//     const cache = {};
//     return function (n) {
//         if (n in cache) {
//             console.log('Fetching from cache for', n);
//             return cache[n];
//         } else {
//             console.log('Computing result for', n);
//             const result = fn(n);
//             cache[n] = result;
//             return result;
//         }
//     }
// }

// const factorial = memoize(function (n) {
//     if (n === 0) {
//         return 1;
//     } else {
//         return n * factorial(n - 1);
//     }
// });

// console.log(factorial(5)); 

//Fibonacci function with memoization
// function memoize(fn) {
//     const cache = {};
//     return function (n) {
//         if (n in cache) {
//             console.log('Fetching from cache for', n);
//             return cache[n];
//         } else {
//             console.log('Computing result for', n);
//             const result = fn(n);
//             cache[n] = result;
//             return result;
//         }
//     }
//     console.log(cache);
// }

// const fibonacci = memoize(function (n) {
//     if (n <= 1) {
//         return n;   
//     } else {
//         return fibonacci(n - 1) + fibonacci(n - 2);
//     }
// });

// console.log(fibonacci(10));

//Prototype
let a = {"name": "John", "age": 30};
console.log(a);

let myUniv = Object.create(a);
console.log(myUniv.name); // Output: John
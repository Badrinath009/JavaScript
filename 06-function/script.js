// Function :
// Funtion is a reusable block of code to do a specific task.

//Syntax :
// function sag(){
//     code
// }

// function print(name) {
//   for (let i = 0; i < 5; i++) {
//     // console.log(name);
//     return name;
//   }
// }

//print("lit"); // function call or function invoke

// Create a function to add two lines in JS

// let num1 = 20;
// let num2 = 30;
// let add = function (n1, n2) {
//     //console.log("Result = ", n1 + n2);
//     return n1 + n2;
// }
// console.log(add(num1,num2));
// let res = add(num1, num2);
// console.log(res);

// console.log(`The addition of 2 and 3 is ${2+3}`);

// Arrow Function :

// let add = (n1,n2) => {

//     return n1 + n2;
// }

// add(20,30);

// Callback Function :

// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// let res = 0;
// nums.forEach((el) => {
//   console.log((res += el));
// });

console.log("Order placed. Please Wait for the Food!");

setTimeout(function () {
  console.log("Waiting.");
}, 1000);

setTimeout(function () {
  console.log("Waiting..");
}, 2000);

setTimeout(function () {
  console.log("Waiting...");
}, 3000);

setTimeout(function () {
  console.log("Food is ready!");
}, 4000);


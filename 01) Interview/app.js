

// setInterval(() => {  // Callback Function
//     console.log("Hello every 3 seconds");
// }, 3000);



// setTimeout(() => { // Callback Function
//     console.log("Hello after 2 seconds");
// }, 2000);



// let obj1 = { name: "Ayan" };
// let obj2 = obj1;
// obj2.name = "Bhai";
// console.log(obj1.name); // Output: "Bhai"
// console.log(obj1); // Output: "Bhai"
// console.log(obj2); // Output: "Bhai"

// console.log(0 == false) // true
// console.log(0 === false) // false



// let map = [1,2,3,4,5];  // 📌 Original array change nahi hota
// let mapRes = map.map((num) => {
//     return num * 2;
// })
// console.log(mapRes);




// let filter = [1,2,3,4,5]; // 📌 Original array change nahi hota
// let filRes = filter.filter((num) => {
//     return num % 2 === 0;
// })
// console.log(filRes);




// let reduce = [1,2,3,4,5]; // 📌 Original array change nahi hota
// let redRes = reduce.reduce((acc, curr) => {
//     return acc + curr;
// }, 0)
// console.log(redRes);





// let str = "aaaaabbbbb";
// console.log(str.split("").reverse().join(""));




// // Closure Example
// function outer() {
//     const x = 10;

//     return function innner() {
//         console.log(x);
//     }
// }
// outer()();



// // Closure Example
// function outerr() {
//     const y = 25;

//     return function inner() {
//         console.log(y);
//     }
// }

// outerr()();




// let obj = {
//     name: "Ayan",

//     getname : function() {
//         return this.name;
//     }
// }
// console.log(obj.name);
// console.log(obj.getname());



// ----------------------------Array Methods push, pop, unshift, shift-------------------------------------------------
// let push = [1,2,3];
// push.push(4,5);
// console.log(push);

// let pop = [1,2,3];
// pop.pop();
// console.log(pop);


// let unshift = [1,2,3];
// unshift.unshift(200,100,300);
// console.log(unshift);

// let shift = [1,2,3];
// shift.shift();
// console.log(shift);



// console.log(![]); // false

// if ([]) {
//     console.log("i am present")

// } else {
//     console.log("i am absent")

// }




//------------------------------------Reverse a string without using inbuilt functions-------------------------------------------------
// const strRev = "ayan";
// console.log(strRev.split("").reverse().join(""));









//------------------------------------Reverse a string without using inbuilt functions-------------------------------------------------
// let str = "abcdef";
// let res = "";

// for(let char of str) {
//     res = char + res;
//     console.log(res);
// }
// console.log(res);






//------------------------------------Array Destructuring-------------------------------------------------
// let arr = [1,2,3,4,5];
// let [a,b,c,d,e] = arr;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// console.log(a,b,c,d,e);









//------------------------------------Ternary Operator-------------------------------------------------
// let age = 20;
// let res = age > 18 ? "you are a man" : "you are child";
// console.log(res);







//------------------------------------Function Declaration-------------------------------------------------
// Function ko direct function keyword + function name ke saath define karte hain.
// 👉 Important point
// ✔ Hoisting hoti hai
// Matlab function ko define karne se pehle bhi call kar sakte ho.

// function hello() {
//     console.log("functions declaration");
// }
// hello();










//------------------------------------Function Expression-------------------------------------------------
// Function ko variable ke andar assign karte hain.
// 👉 Important point
// ❌ Hoisting nahi hoti
// Matlab pehle call karoge to error aayega.

// const funEx = function () {
//     console.log("function expression");
// };
// funEx();







//------------------------------------Template Literals-------------------------------------------------
// Template literals JavaScript me string likhne ka modern tareeka hai, jo
// ✔ readable hota hai
// ✔ variables easily insert kar sakte ho
// ✔ multi-line strings support karta hai
// ${} ke andar variable ya expression likh sakte ho.
// ✔ Uses **backticks ()** ✔ Supports **string interpolation (${})** ✔ Supports **multi-line strings** ✔ Cleaner & readable than +` operator


// console.log(`Hello, my name is Ayan.`);
// let name = "Ayan";
// let age = 20;
// console.log(`My name is ${name} and I am ${age} years old.`);
// let a = 5;
// let b = 10;
// console.log(`sum = ${a + b}`);
// console.log(`division = ${a - b}`);


// let name = "Ayan";
// let html = `
//     <div>
//         <h1>Hello ${name}</h1>
//         <p>Welcome to web development</p>
//     </div>
// `;
// console.log(html);









//------------------------------------JavaScript Data Types-------------------------------------------------
// 1️⃣ Primitive Data Types
// 2️⃣ Non-Primitive (Reference) Data Types


// 1️⃣ Primitive Data Types (Immutable)
// 👉 Ye single value store karte hain
// 👉 Memory me direct value store hoti hai


// 2️⃣ Non-Primitive (Reference) Data Types
// 👉 Ye multiple values store kar sakte hain
// 👉 Memory me reference store hota hai



// 📊 Primitive vs Non-Primitive Data Types (JavaScript)
// | Feature          | Primitive Data Types                                                   | Non-Primitive Data Types                      |
// | ---------------- | ---------------------------------------------------------------------- | --------------------------------------------- |
// | Definition       | Single value store karte hain                                          | Multiple values / collection store karte hain |
// | Nature           | **Immutable** (change nahi hota)                                       | **Mutable** (change ho sakta hai)             |
// | Stored in Memory | Direct value store hoti hai                                            | Reference (address) store hota hai            |
// | Copy Behavior    | **Pass by Value**                                                      | **Pass by Reference**                         |
// | Size             | Fixed size                                                             | Dynamic size                                  |
// | typeof result    | Actual type return karta hai                                           | Mostly `"object"`                             |
// | Comparison       | Value se compare hota hai                                              | Reference se compare hota hai                 |
// | Examples         | `Number`, `String`, `Boolean`, `Undefined`, `Null`, `Symbol`, `BigInt` | `Object`, `Array`, `Function`                 |



// Difference between Primitive and Non-Primitive Data Types (JavaScript).
// | Basis           | Primitive Data Types                                     | Non-Primitive Data Types                        |
// | --------------- | -------------------------------------------------------- | ----------------------------------------------- |
// | Definition      | Single, simple value store karte hain                    | Multiple values / complex data store karte hain |
// | Nature          | **Immutable** (value change nahi hoti)                   | **Mutable** (value change ho sakti hai)         |
// | Memory Storage  | Direct value store hoti hai                              | Reference (memory address) store hota hai       |
// | Passing Method  | **Pass by Value**                                        | **Pass by Reference**                           |
// | Size            | Fixed size                                               | Dynamic size                                    |
// | `typeof` Result | Actual data type return karta hai                        | Mostly `"object"`                               |
// | Comparison      | Value ke basis par hota hai                              | Reference ke basis par hota hai                 |
// | Examples        | Number, String, Boolean, Undefined, Null, Symbol, BigInt | Object, Array, Function                         |









//------------------------------------Array Methods-------------------------------------------------
// let arr = [1,2,3,4,5];
// arr.push(6); // Adds element at the end
// console.log("After push:", arr);

// arr.pop(); // Removes element from the end
// console.log("After pop:", arr);

// arr.unshift(0); // Adds element at the beginning
// console.log("After unshift:", arr);

// arr.shift(); // Removes element from the beginning
// console.log("After shift:", arr);

// let mappedArr = arr.map(num => num * 2); // Creates a new array with modified elements
// console.log("After map:", mappedArr);

// let filteredArr = arr.filter(num => num % 2 === 0); // Creates a new array with filtered elements
// console.log("After filter:", filteredArr);

// let reducedValue = arr.reduce((acc, curr) => acc + curr, 0); // Reduces array to a single value
// console.log("After reduce:", reducedValue);

// console.log("After slice:", arr.slice(1,3));
// console.log(arr); // Original array remains unchanged

// let res = arr.splice(1,2, 20,30); // Modifies the original array
// console.log("After splice:", arr);
// console.log(arr); // Original array is changed

// let newarr = [];
// let ress = arr.forEach((num)=> {
//     let n = num * 2;
//     newarr.push(n);
// })
// console.log("After forEach:", newarr); //forEach does not return a new array
// console.log(newarr.find((num) => num > 40)); // returns the first element that satisfies the condition

// console.log(newarr.sort((a,b) => a - b)); // Sorts the array in ascending order
// console.log(newarr.sort((a,b) => b - a)); // Sorts the array in descending order

// console.log(newarr);

// newarr.reverse(); // Reverses the array
// console.log("After reverse:", newarr);

// let sum = newarr.reduce((acc,curr) => {
//     return acc + curr;
// },0); // Reduces the array to a single value
// console.log("After reduce:", sum);



// console.log(newarr);
// console.log(newarr.findIndex((num) => num > 10)); // returns the index of the first element that satisfies the condition



// console.log(newarr.includes(60)); // checks if the array includes a certain element

// let newArrr = ["ayan", "bhai", "kya", "kar", "raha", "hai"];
// console.log(newArrr.join(" ")); // joins the array elements into a string










//------------------------------------Higher-Order Function (HOF)-------------------------------------------------
// JavaScript me Higher-Order Function wo function hota hai jo:
// 1️⃣ kisi function ko argument ke roop me accept kare, ya
// 2️⃣ kisi function ko return kare

// function greet(name) {
//     return "Hello " + name;
// }

// function higherOrder(fn) {
//     console.log(fn("Ayan"));
// }
// higherOrder(greet);





// function outer() {
//     return function inner() {
//         console.log("Inner function called");
//     }
// }

// const fn = outer();
// fn();











//------------------------------------Every Method And Some Method-------------------------------------------------
// Every() method
// 👉 Check karta hai:
// Kya array ke saare elements condition pass kar rahe hain?
// Agar ek bhi element fail → result false
// Sab pass → result true

// let arr = [2,4,6,8,10];
// let isAllEven = arr.every((num) => num % 2 === 0);
// console.log("Are all numbers even?", isAllEven); // true



// Some() method
// 👉 Check karta hai:
// Kya array me koi bhi element condition pass kar raha hai?
// Agar ek bhi element pass → result true
// Sab fail → result false


// let isAnyOdd = arr.some((num) => num % 2 !== 0);
// console.log("Is there any odd number?", isAnyOdd); // false



// let arr = [1,2,3,4,5,6,7,8,9,10];
// console.log(arr.every((num) => num > 0)); // true
// console.log(arr.some((num) => num > 8)); // true
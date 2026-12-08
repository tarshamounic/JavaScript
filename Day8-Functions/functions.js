//*1
function greet(){
    console.log("Morning!!! Lets learn Fucntions in JS");
}
greet();

//*2
function sum(a,b){
    console.log(a+b);
}
sum(10,20);

//*3
function difference(c,d){
    console.log(c-d);
}
difference(11); //Nan why because teh value for d is not initialized, d becomes undefined (number - undefined=>NaN)

//*4
function name(){
    console.log("Hello");
}
name("Abc");//Hello

//*5
function mul(a,b){
    console.log(a * b);
}
mul("Hii", 2); 

//*6
// function users(a,b){
//     console.log(a,b);
// }
// users("voice"); //voice undefined

function flower(i,j){
    console.log(i,j);
}
flower("Lilly", "Lotus", "Rose");

//*7 
function user(a,b,c,k){
    console.log(arguments);
    console.log(user[2]); //undefined
    // console.log(a,b,c,k);
}
user("pop", "sing", "vocal","dance");




function functionName(){
    console.log(" Named Function \n Function Definition \n Function Declaration");
}

functionName();

//? Anonymous function 
//* It is generally used to passed as an argument or as a callback function.
// function() {
//     console.log("ANONYMOUS FUNCTION");
// } // to overcome this we go for function expression.

//? Function Expression
//*Function stored iniside a variable is known as function expression
let func = function(){
    console.log("Function Expression..")
    // return "hii"
}
func();
console.log(func); 
console.log(func()); // calling - return - undefined if there is no return statement then undefined , else it returns statement.

let func2 = function demo() { //using functionName
    console.log("Function expression using functionName");
}
func2();

let func3 = functionName;
func3();  
functionName();

function wish(){
    console.log("Morning ...");
    return "Have a great day..";
}
let d = wish; // reference
// d();
console.log(d()); // calling - return - oif there is no return type then  undefined

//? IIFE function 
//* Immediately Invoked Function Expression, it will be execute just after declaration

let data = "Tarsha";

(function(user){
    console.log("IIFE Function");
    console.log("Hello " + user);
})
("Tarsha");

(function(){
    console.log("without function name ");
}())


//! Arrow fucntion
let arrow = () => console.log("Hello this is arrow function");
arrow();
let val = arrow();
console.log(val);//undefined

let arrow1 = () => "Stars";
let val1 = arrow1();
console.log(val1);



let iseven = (num) => (num % 2 ===0) ? "even" : "odd";
console.log(iseven(11));

//!HOF and callback function
// function hof(a){
//     console.log(a);
//     a();
// }
// hof(17); // this is normal function

// hof(function() {
//     console.log("This is a Call back function..");
    
// });

// function res(a, b){
//     console.log(a+b);
// }
// function addition(para1){ //hof
//     console.log("An addition function");
//     console.log(para1);
//     para1(10, 20); 
// } 
// addition(res) ;//callback function
//*using arrow and iife ...
function hof(s){
    console.log(s);
    s();
}

hof(() => "Tarsha");
// hof((function() {
//     return "Stars";
// }) ());

//*Temparature converter

let celsius = 30;
let temperatureConverter = (celsius, callback) => {
    return callback(celsius);
};

let tempInFahrenheit = (degreeIncel) => {
    return (degreeIncel * 9) / 5 + 32;
};
let tempInKelvin = (degreeIncel) => {
    return degreeIncel + 273.14;
};

let fahrenheit = temperatureConverter(celsius, tempInFahrenheit);
console.log(fahrenheit);

let kelvinTemp = temperatureConverter(celsius, tempInKelvin);
console.log(kelvinTemp);

//* BMI Calculator 
let calc = (weight, height, callback) => {
    return callback(weight, height);
};
let BMI = (w, h) => {
    return w / (h*h);
};
let output = calc(68, 1.49, BMI);
console.log(output);









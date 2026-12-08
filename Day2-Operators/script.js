let val1 = true;
let val2 = false;
let result = val1 + val2; // 1 + 0 implicit conversion
console.log(result); //1

let a = 10 ;
let b = " Stars"; // here it performs concatenation
f = a + b;
console.log(f);

let m = undefined;
let n = true;
res = m + n;
console.log(res); // any values present undefined while concat the result will be NaN and typeof Nan is Number.

let name = "Tarsha ";
let u = undefined;
res = name + u ;
console.log(res); // if we concat string value and undefined then we get as it is the the string value + undefined.

let num1 = "17";
let num2 = 20;
num = num1 + num2;
console.log(num); //string type result and it concate the value
console.log(typeof(num)); //string

let n1 = true;
let n2 = "Tarsha";
res = n1 + n2;
console.log(res);
console.log(typeof(res));

let val3 = undefined;
let val4 = 18;
console.log(typeof(val3 + val4)); // Number
console.log(val3 + val4); //Nan


//! truthy and falsy value 
console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
console.log(Boolean("")); 

console.log(typeof(null)); // object
console.log(typeof(typeof(null))); //string
console.log(typeof(typeof(10))); //the inner typeof evaluates "number" so the outer typeof evaluates string.it goes for all datatype.

console.log(Boolean(10) + null + typeof(typeof(null))); // 1string
console.log(Number(Boolean(1000)) + Number(typeof(null)) + "undefined");
console.log(true + String(false) + null);
console.log(typeof(undefined) + "" + 945 + Boolean(null));
console.log(Number(false) + Boolean(NaN) + 1);

// subtraction 
let c = 10;
let d = "10";
console.log(c -d);//0
d = "10a";
console.log(c-d);
let n3 = null; //0
let n4 = 10;
console.log(n4 -n3);
console.log(Number(null));

//! Multiplication
let n5 = 10;
let n6 = 5;
console.log(n5 * n6);

//modulus
console.log(n6 % n5);

//divison
console.log(n6/ n5);

//exponential 
let n7 = 9;
let n8 = 3;
console.log(n7 ** n8);
console.log("s" * 0);

//Assignment Operator 
let t1 = 17 ;
let  t2 = 8;

// t1 += t2 ;
// console.log(t1);  //25

// t1 %= t2;
// console.log(t1); // 1 remainder

// t2 %= t1;
// console.log(t2); // 8 

// t1 -= t2;
// console.log(t1);   //9

// t1 /= t2;
// console.log(t1); // 2.1

// t1 = "tarsha";
// t2 = 17;
// console.log(t1 += t2); // tarsha17

// t1 = "tarsha";
// t2 = 17;
// console.log(t1 -= t2); //Nan 

// t1 = "apple";
// t2 = 20;
// console.log(t1 %= t2); //nan 

// t1 = true;
// t2 = 10;
// console.log(t1 /= t2);//0.1

// t1 = false;
// t2 = 17 ;
// console.log(t1 %= t2); // 0

// t1 = true;
// t2 = "apple";
// console.log(t1 % t2); //nan
// console.log(t2%=t1); //nan

// t1 = undefined;
// t2 = false;
// console.log(t1 /= t2); //nan

// t1 = true; //1
// t2 = "17";
// console.log(t1 /= t2);// 0.05

// t1 = 7 ;
// t2 = 8;
// console.log(t1 *= t2 -5); //21 
let expr = t1+t2- (t1-t2) * 3 ;
console.log(expr); -2



















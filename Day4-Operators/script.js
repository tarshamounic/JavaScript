//! Comparison Operator
// let a = 17;
// let b = 25;
// console.log(a > b);
// console.log(a < b);

// let c = 20;
// let d = 20;

// console.log(c >= d);
// console.log(c <= d)
// let n1 = 10;
// let n2 = "10";

// console.log(n1 == n2); //checks the value
// console.log(n1 === n2); // checks the datatype it is strict conparison.

// console.log(n1 != n2); //false
// console.log(n1 !== n2); //true

//? let word = "Key";
//? let num = 10;
// console.log(word == num);
// console.log(word === num);
// console.log(word !== num);

// console.log(true === "true");
// console.log("Tarsha" ==="TARSHA");
// console.log("Tarsha" == "Tarsha");
// console.log(true >= true);

// console.log(null == undefined);
// console.log(null === null);
// console.log(null === 0);
// console.log(null == 0);
// console.log(null >= 0);
// console.log(null <= 0 );

//?let s = undefined;
// console.log( s == undefined);//t
// console.log(s== null); //t
// console.log(s === 0); //false
// console.log(10 >= 2n); //true

console.log([1] != 1); //f
console.log([1] === ["1"]);//f

console.log(["pet", 1 , "Animal"] < ["pot", 2,  "Wild", "forest"]); //t


//* Logical Operators 
let a = true;
let b = false;
let c = "true";
console.log(Boolean(a) || true && 10);//true
console.log(Boolean(b) || true && 10); //10  && false . || true
console.log(b || true && false) ; //false 

console.log(typeof a && typeof b); //boolean
console.log(typeof(a) && typeof(b)); //boolean
console.log(typeof(a) === typeof(b)); //true
console.log(typeof(a) == typeof(c));//false
console.log(a || c);//t

console.log(null || undefined);//undefined
console.log(null && undefined);//null

console.log(typeof("10") + typeof("10")); //stringstring
console.log(typeof(10) === "number");//true
console.log(typeof(100) == Number);//false
console.log([1] + 1); //array converts to string
console.log({a:1} + 1);//[object Object]1
console.log(typeof(Object));//function
console.log(typeof(object));//undefined
console.log(typeof("object"));

console.log(0.1+0.2 == 0.3);//false 
console.log(NaN == undefined); //fasle 
console.log(true == "true"); //fasle 












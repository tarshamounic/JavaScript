//!Logical Not operator --> always converts false to true and true to false
let value = "car";
console.log(!value); //false
let v2 = "";
console.log(!v2); //true

//!Ternary operators
//? condition ? true statement : false statement
" " ? console.log("Hello") : console.log("Byee"); //true - hello
"" ? console.log("Hello") : console.log("Byee"); //false - bye
!"" ? console.log("Hello") : console.log("Byee");
!1 ? console.log("Hello") : console.log("Byee"); //bye
undefined ? console.log("Hello") : console.log("Byee"); //bye
!undefined ? console.log("Hello") : console.log("Byee"); //hello
[] ? console.log("Hello") : console.log("Byee"); //hello
null ? console.log("Hello") : console.log("Byee");

//!Unary operator
//? Increment --> post and pre
//? Decrement --> post and pre
//?typeof

// let age = prompt("Enter your age");
// age >= 0 && age <= 5
//   ? console.log("👧🏻")
//   : age >= 5 && age <= 15
//     ? console.log("🏏")
//     : age >= 15 && age <= 40
//       ? console.log("💃🏻")
//       : age >= 40 && age <= 60
//         ? console.log("💵")
//         : age >= 60 && age <= 70
//           ? console.log("🥂")
//           : console.log("RIP😢");

let user = prompt("Enter input");
user=="true" ? console.log("Login successfully...") : user=="false" ?console.log("Login failed") : console.log("invalid credentials");

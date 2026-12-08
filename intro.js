console.log("Hello, This is Tarsha");

var a = 17;
console.log(a);
console.log(typeof(a));
let name = "Tarsha";
console.log(name);
console.log(typeof(name));

const b = null;
console.log(typeof(b)); //object

const c = undefined;
console.log(typeof(c));

let d ; //for-- undefined type const not suitable.
console.log(typeof(d));

// let username;
// console.log(username); undefined

 let username = "Pikachu";
// console.log(username);
 
 // let username redeclaration is not possible .Cannot redeclare block-scoped variable 'username'
username = "Pokemon";
console.log(username); //reinitialization is possible

// const can  be only done by assigning both variables and values //initialization and declaration.

// var has a global scope which can be done declaration and initialization, redeclaration and reinitialization

//let is like a local variable which can't be redeclaration.
//! Nested Function 
function parent(){
    console.log("Parent func..");
    function child() {
        console.log("Child func..");
    }
    child();
}
parent();
// child(); // cant call a inner func outside the block -child is not defined


function outerFunc() {
    console.log("Outer Function");
    function innerFunc(){
        console.log("Inner Function");
    }
    // return innerFunc(); 
    return innerFunc; 
}
//!Function currying
outerFunc()(); //it is not a function
// let val = outerfunc();
// val();

//!Closures 
//* Closures is a meachanism where inner function can able to access the outer function variables even after a execution of outer function.

let a = "Tarsha";
console.log(a);
function parent() {
    let fname = "Flower";
    console.log(fname);
    function child() {
        return fname + " Bouquet";
    }
    return child;
}
let val = parent();
let data = val();
console.log(val);//stores the child func reference.
console.log(data);

//!Generator function
function* users() {
    yield console.log("Michael");
    yield console.log("Jackson");
    yield console.log("Dj");
    yield console.log("Batman");
    yield console.log("Altman");
    yield console.log("Tarsha");
    return "Last statement"
}
let d = users();
console.log(d);
let r = d.next();
console.log(r);
r = d.next();
console.log(r);
r = d.next();
console.log(r);
r = d.next();
console.log(r);
r = d.next();
console.log(r);
r = d.next();
console.log(r);
r = d.next();
console.log(r);





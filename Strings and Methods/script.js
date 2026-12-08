// let str = "tarsha";
// let str2 = "mounic";
// let str3 = new String("Tarsha"); // new is a keyword which creates an object.
// console.log(str3);
// console.log(typeof(str3)); 

//!Methods
let  str = "Tarsha Mounic";
let len = str.length;
console.log(len);

let data = str.at(5); // -ve, +ve arguments
console.log(data); 

data = str.charAt(3);//+ve arguments
console.log(data);

let s = "New day";
res = s.concat(":Good day to begin", true , 17082004);
console.log(res);

let s1 = "Pommerian";
res = s1.endsWith("n"); //return boolean
console.log(res);

res = s1.startsWith("n"); 
console.log(res);

let str2 = "The fox is brown";
res = str2.includes("fox");
console.log(res);
res = str2.indexOf("e");
console.log(res);

//?lastIndexOf
res = str2.lastIndexOf("o");
console.log(res);

//!Substring slice substr
//? Extract the part of the string
let name ="Michele Morone";
let val = name.slice();//Michele Morone
console.log(val);
val = name.slice(2);
console.log(val);//chele Morone
val = name.slice(2,6);//(2,(6-1) =>5)
console.log(val);//chel
val = name.slice(-7);
console.log(val);// Morone
val = name.slice(-5,-6);//second argument is smaller than first argument then it will always shows empty string " ".
console.log(val);
val = name.slice(-5,-5); //(-5, -5-1 =>-6)
console.log(val); // " "

val = name.slice(3,-5);
console.log(val);//hele M
val = name.slice(true, -1);
console.log(val);//ichele Moron
val = name.slice(null, true);
console.log(val);//M
console.log(name.slice(3,1)); //" "
console.log(name.slice(null,undefined)); //Michele Morone

//? substring
console.log(name.substring(3));//hele Morone
console.log(name.substring(-4));//Michele Morone 
console.log(name.substring(2,5));//che (5-1 ==> 4);
console.log(name.substring(-1,0));//" "
console.log(name.substring(true, 10));//ichele Mo
console.log(name.substring(true, false)); //M
console.log(name.substring(true, undefined));//ichele Morone
console.log(name.substring(null, undefined));//Michele Morone

//? substr
let toy = "Jingle BeLL";
let r = toy.substr(-2);
console.log(r);//LL
r = toy.substr(-2,-5);//" "
console.log(r);
console.log(toy.substr(3,6));//gle Be
console.log(toy.substr(-5, 3));// Be
console.log(toy.substr(undefined, true));//J

//! padend and padstart

let contact = 1234567890;
// let st = contact.toString();
// console.log(st);
// let last3 = st.slice(-3);
// console.log(last3);//890
// console.log(last3.padStart(10, 'x'));

let masked = contact.toString().slice(-3).padStart(10, 'X');
console.log(masked);//XXXXXXX890

masked = contact.toString().slice(0,3).padEnd(10,"rose");
console.log(masked);//123roseros

masked = contact.toString().slice(3,8).padStart(10,"rose");
console.log(masked);//roser45678

masked = contact.toString().slice(3,8).padStart(10,"😒");
console.log(masked);

//!split()
let say = "Learning String Methods";
let result = say.split();
console.log(result);//['Learning String Methods']

console.log(say.split(""));
console.log(say.split(" ",5));
console.log(say.split("",8)); 
console.log(say.split(" "));

function isPalin(say){
    let reverseStr = say.split("").reverse().join("");
    console.log(reverseStr);
    if(say === reverseStr){
        console.log("Palindrome");
    }
    else{
        console.log("Not a Palindrome");
    }
}
isPalin("level");

//!trim. trimEnd, trimStart 
let n = " Tarsha     Mounic        ";
console.log(n);
console.log(n.trim());//remove spaces.
console.log(n.trimStart());//remove the starting spaces.
console.log(n.trimEnd());//remove End spaces.




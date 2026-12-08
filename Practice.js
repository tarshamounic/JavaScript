//* console.log(NaN > false); //false
//* console.log(typeof(String) + 4); //function4
//* console.log(NaN && false); //NaN 
//* console.log("2" > "14");//true if both are string it compares ascii value
//* console.log("24" < "42");//true

// let first_number = Number(prompt("Enter the first number"));
// let second_number =Number(prompt("Enter the second number"));
// let operation = prompt("Enter the operator");

// switch(operation) {
//     case "+" :
//         console.log(first_number + second_number);
//         break
//     case "-" :
//         console.log(first_number - second_number);
//         break
//     case "*" :
//         console.log(first_number * second_number);
//         break
//     case "/" :
//         console.log(first_number / second_number);
//         break
//     case "%" :
//         console.log(first_number % second_number);
//         break
//     default:
//         console.log("Invalid Number");
// }

let a = 30;
let b = 30;
let c = 20;
// let largest = a
// switch(true){
//     case (a > b && a > c):
//         largest = a
//         console.log("greater a");
//         break
//     case (b > a && b > c):
//         largest = b;
//         console.log("greater b");
//         break
//     case (c > a && c > b) :
//         largest = c
//         console.log("greater c");
//         break
//     default:
//         console.log("Invalid");
// }

switch(true){
    case (a === b && b === c):
        console.log("all 3 greater");
        break
    case (a === b || b === c && a > c):
        console.log("the 2 num is largest" + " a "  + "b");
        break
    case (c > a && c > b) :
        largest = c
        console.log("greater c");
        break
    default:
        console.log("Invalid");
}

let num = prompt("give a number");
let val = Number(num);
switch(val){
    case 1:
        console.log("Male");
        break;
    case 2:
        console.log("Female");
        break;
    default:
        alert("invalid number");
}

function largest(a,b,c){
    if(a > b && a > c){
        console.log(a);
    }
    else if (b > a && b > c){
        console.log(b);
    }
    else {
        console.log(c);
    }
}

largest(20,25,15);

//calcs square
function sq(num){
    console.log(num * num);
}
sq(7);

//factorial 
function fact(num){
    
}






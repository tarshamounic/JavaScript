//!Conditional statement

if(false){
    console.log("It is true block statement");
}
else {
    console.log("It is a false block statement")
}

//* if else statement 
let age = 22;
if(age > 18){
    console.log("You are eligible to vote");
}
else{
    console.log("You are not eligible to vote");
}

//* if 
if(!null){ //true
    console.log("true block statement");
}

//*else if
if(NaN){
    console.log("1. Flowers");
}
else if(true){
    console.log("2. Hills");
}
else if(null){
    console.log("3. Mountains");
}
else if(undefined){
    console.log("4. Bike Rides");
}
else if(1){
    console.log("5. Dance");
}
else {
    console.log("Travelling");
}

//* Switch-case statement
let day = 6;
switch(day){
    case 1 : 
        console.log("Monday");
        break
    case 2 : 
        console.log("Tuesday");
        break
    case 3 : 
        console.log("Wednesday");
        break
    case 4 : 
        console.log("Thursday");
        break
    case 5 : 
        console.log("Friday");
        break
    case 6 : 
        console.log("Saturday");
        break
    case 7 : 
        console.log("Sunday");
        break
    default:
        console.log("Invalid number")

}

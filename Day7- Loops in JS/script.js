//! While Loop
let count = 10
// while(count <= 10){
//     console.log("count " + count);
//     count += 1;
// }

while(count <= 20){
    if(count % 2 == 0){
        console.log(count); 
    }
    count++;
}

let str = "Tarsha Mounic";
let i = 0;
let consonant = "";
let vowel = "";

/* while(i < str.length){
    //*  console.log(str[i]);
    //*  i++;
    if(str[i] == "a" || 
        str[i] == "e" || 
        str[i] == "i" || 
        str[i] == "o" || 
        str[i] == "u" )
        {
            // consonant += "*";  //remove vowel and add *
            // console.log("vowel " + str[i]); print line by line 
            vowel += str[i];
        } 
    else {
        consonant += str[i];
    }
    i++;
}
console.log(vowel);
console.log(consonant); */

//using a while loop to remove the vowel and printing the emoji
while(i < str.length){
    //*  console.log(str[i]);
    //*  i++;
    if(str[i] == "a" || 
        str[i] == "e" || 
        str[i] == "i" || 
        str[i] == "o" || 
        str[i] == "u" ) {
            consonant += "👍";
        }
    else{
        consonant += str[i];
    }
    i++;
}
console.log(consonant);
  
//skipping the number and printing using while loop
let a = 0;
while(a <= 10){
    if(a === 4 || a === 8){
        a++;
        continue;
    }
   console.log(a);
   a++;
}

//* 1.Check number is prime or not 
let num = 9;
let n = 1;
let c = 0;
while(n <= num){
    if(num % n == 0){
        c++ ; //finding the factor if the count is 2 then only it prime
    }
    // else{
    //     console.log("not a prime");
    // }
    n++;
}
if (c == 2){
    console.log("is prime");
}
else{
    console.log("not a prime");
}

//* 2. count num of vowels in a string.

let s1 = "icon digital";
let c1 = 0;
let i1 = 0;
while(i1 < s1.length){
    if(s1[i1] == "a" ||
       s1[i1] == "e" ||
       s1[i1] == "i" ||
       s1[i1] == "o" ||
       s1[i1] == "u"
    )
    {
        c1++;
    }
    i1++;
}

console.log(c1);

//* 3. check whether the specified string is palindrome.

let str1 = "level";
let str2 = ""
let i2 = str1.length -1;
while(i2 >= 0){
    str2 = str2 + str1[i2];
    i2--;
}
if(str2 == str1){
    console.log("Palindrome");
}
else{
    console.log("Not a Palindrome");
}

// let s2 = "mom"; 
// let s3 = ""
// let left = 0;
// let right = s2.length - 1 ;
// while(left < right){ //two pointer
//     if(s2[left] == s2[right]){
//         s3 += s2;
//     }
//     left++;
//     right--;

// }
// if(s2 === s3){
//     console.log("Palindrome");
// }
// else{
//     console.log("Not a Palindrome");
// }


//* 4. count number of prime numbers between 50 to 100


let num1 = 50;
let count_prime = 0;
while(num1 >= 100){
    let i = 2;
    let isPrime= true;
    while(i < num1){
        if(num1 % 2 === 0){
            isPrime = false;
            break;
        }
    i++;
    }
    if(isPrime){
        console.log(num1);
        count_prime++;
}
    num1++;
}

//* 5.check whether the number is divisible by 11 
let n1 = 131;
if(n1 % 11 === 0){
    console.log(n1 + " is divisible by 11");
}
else{
    console.log(n1 + " is not divisible by 11");

}


//electricity bill
let unit = 360;
let bill = 0;
if(unit <= 100){
    bill = unit * 3;
}
else if(unit <= 200){
    bill = (100*3) + (unit - 100) * 5;

}

else if(unit <= 300){
    bill =(100*3) + (100*5) + (unit - 300) * 7;
}

else if(unit > 300) {
    bill = (100*3) + (100*5) + (100 * 7) + (unit - 300) * 10;
}
console.log(bill);


//! do while loop 

let m = 5 ;
do {
    console.log("Do while execute atleast one time.");
    m++;
    break;
}
while(m <= 8);

//! for loop
let k = 13;
for(i = 1 ; i <= k; i++){
    if(i%2 == 0){
        console.log("Even Number");
        break;
    }
    else{
        console.log("Odd Number");
    }
    break;
}
//* reverse a string
let name = "puppy";
let s2 = "";
for(let i = name.length - 1 ; i>=0; i--){
    s2 += name[i];

}
console.log(s2);



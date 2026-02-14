            // Chapter no 12 to 13

// Question no 01
var char = prompt("Enter a character:");

var code = char.charCodeAt(0);

if (code >= 48 && code <= 57) {
    alert("It is a number.");
}
else if (code >= 65 && code <= 90) {
    alert("It is an uppercase letter.");
}
else if (code >= 97 && code <= 122) {
    alert("It is a lowercase letter.");
}
else {
    alert("It is a special character.");
}


// Question no 02
var num1 = prompt("Enter first integer:");
var num2 = prompt("Enter second integer:");

if (num1 > num2) {
    alert(num1 + " is larger.");
}
else if (num2 > num1) {
    alert(num2 + " is larger.");
}
else {
    alert("Both numbers are equal.");
}


// Question no 03
var number = prompt("Enter a number:");

if (number > 0) {
    alert("Number is Positive.");
}
else if (number < 0) {
    alert("Number is Negative.");
}
else {
    alert("Number is Zero.");
}


// Question no 04
var letter = prompt("Enter a single character:");

if (letter.length === 1) {
    letter = letter.toLowerCase();

    if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
        alert("True (It is a vowel)");
    } else {
        alert("False (It is not a vowel)");
    }
} else {
    alert("Please enter only one character.");
}


// Question no 05
var correctPassword = "12345";

var userPassword = prompt("Enter your password:");

if (!userPassword) {
    alert("Please enter your password");
}
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}


// Question no 06
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} 
else {
    greeting = "Good evening";
}

alert(greeting);


// Queston no 07
var time = +prompt("Enter time in 24-hour format (e.g., 1900):");

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
}
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
}
else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
}
else {
    alert("Invalid time format.");
}

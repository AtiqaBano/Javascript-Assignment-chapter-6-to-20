            // CHAPTER NO 9 TO 11

// Question no 01
var city = prompt("Enter your city name:");

if (city === "karachi") {
    alert("Welcome to city of lights");
}


// Question no 02
var gender = prompt("Enter your gender (male/female):");

if (gender === "male") {
    alert("Good Morning Sir.");
} 
else {(gender === "female") 
    alert("Good Morning Ma’am.");
}


// Question no 03
var color = prompt("Enter traffic signal color:");

if (color === "red") {
    alert("Must Stop");
}
else if (color === "yellow") {
    alert("Ready to move");
}
else { (color === "green") 
    alert("Move now");
}


// Question no 04
var fuel = prompt("Enter remaining fuel in litres:");

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}


// Question no 05
// a
var a = 4;
if (++a === 5){
    alert("given condition for variable a is true");
}

// b
var b = 82;
if (b++ === 83){
    alert("given condition for variable b is true");
}

// c
var c = 12;

if (c++ === 13){
    alert("condition 1 is true");
}
if (c === 13){
    alert("condition 2 is true");
}
if (++c < 14){
    alert("condition 3 is true");
}
if(c === 14){
    alert("condition 4 is true");
}


// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost){
    alert("The cost equals");
}


// e
if (true){
    alert("True");
}
if (false){
    alert("False");
}


// f
if("car" < "cat"){
    alert("car is smaller than cat");
}


// Question no 06
var totalMarks = Number(prompt("Enter total marks:"));
var marks1 = Number(prompt("Enter marks of first subject:"));
var marks2 = Number(prompt("Enter marks of second subject:"));
var marks3 = Number(prompt("Enter marks of third subject:"));

var obtained = marks1 + marks2 + marks3;
var percentage = (obtained / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtained + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);


// Question no 07
var secretNumber = 7;
var guess = prompt("Guess the secret number (1-10):");

if (guess === secretNumber) {
    alert("Bingo! Correct answer");
}
else {(guess + 1 === secretNumber)
    alert("Close enough to the correct answer");
}


// Question no 08
var num = prompt("Enter a number:");

if (num % 3 === 0) {
    alert("Number is divisible by 3");
}


// Question no 09
var number = prompt("Enter a number:");

if (number % 2 === 0) {
    alert("Even number");
} else {
    alert("Odd number");
}


// Question no 10
var T = +prompt("Enter temperature:");

if (T > 40) {
    alert("It is too hot outside.");
}
else if (T > 30) {
    alert("The Weather today is Normal.");
}
else if (T > 20) {
    alert("Today’s Weather is cool.");
}
else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
}


// Question no 11
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operation = Number(prompt("Enter operation (+, -, *, /, %):"));

var result;

if (operation === "+") {
    result = num1 + num2;
}
else if (operation === "-") {
    result = num1 - num2;
}
else if (operation === "*") {
    result = num1 * num2;
}
else if (operation === "/") {
    result = num1 / num2;
}
else if (operation === "%") {
    result = num1 % num2;
}

alert("Result is: " + result);

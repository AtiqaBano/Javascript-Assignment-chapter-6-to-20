        //   CHAPTER NO 17 TO 20

// Question no 01
var multiArray = [[], [], []];


// Question no 02
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

for (var i = 0; i < matrix.length; i++) {
    document.write(matrix[i] + "<br>");
}


// Question no 03
for (var i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}


// Question no 04
var num = +prompt("Enter table number:");
var length = +prompt("Enter table length:");

for (var i = 1; i <= length; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}



// Question no 05
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}


// Question no 06
// a. Counting
for (var i = 1; i <= 15; i++) {
    document.write(i + ", ");
}
document.write("<br>");

// b. Reverse
for (var i = 10; i >= 1; i--) {
    document.write(i + ", ");
}
document.write("<br>");

// c. Even
for (var i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}
document.write("<br>");

// d. Odd
for (var i = 1; i < 20; i += 2) {
    document.write(i + ", ");
}
document.write("<br>");

// e. Series
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k, ");
}


// Question no 07
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome! What do you want to order?").toLowerCase();

var found = false;

for (var i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        found = true;
        break;
    }
}

if (found) {
    alert(userInput + " is available in our bakery.");
} else {
    alert("Sorry, " + userInput + " is not available.");
}


// Question no 08
var A = [24, 53, 78, 91, 12];
var largest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}

document.write("Largest number is: " + largest);


// Question no 09
var A = [24, 53, 78, 91, 12];
var smallest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}

document.write("Smallest number is: " + smallest);


// Question no 10
for (var i = 5; i <= 100; i += 5) {
    document.write(i + ", ");
}


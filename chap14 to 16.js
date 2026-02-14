            //   Chapter no 14 to 16

// Question no 01
var studentNames = [];


// Question no 02
var studentNames = new Array();


// Question no 03
var fruits = ["Apple", "Banana", "Mango"];


// Question no 04
var numbers = [10, 20, 30, 40];


// Question no 05
var flags = [true, false, true];


// Question no 06
var mixedArray = ["Ali", 25, true, 5.5];


// Question no 07
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("<h3>Qualifications:</h3>");
for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}


// Question no 08
var students = ["Ali", "Sara", "Ahmed"];
var scores = [400, 350, 450];
var totalMarks = 500;

for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write("Score of " + students[i] + " is " + scores[i] + 
    ". Percentage: " + percentage + "%<br>");
}


// Question no 09
var colors = ["Red", "Green", "Blue"];
document.write(colors + "<br>");

// a
var addStart = prompt("Enter color to add at beginning:");
colors.unshift(addStart);
document.write(colors + "<br>");

// b
var addEnd = prompt("Enter color to add at end:");
colors.push(addEnd);
document.write(colors + "<br>");

// c
colors.unshift("Pink", "Purple");
document.write(colors + "<br>");

// d
colors.shift();
document.write(colors + "<br>");

// e
colors.pop();
document.write(colors + "<br>");

// f
var indexAdd = prompt("At which index you want to add color?");
var colorName = prompt("Enter color name:");
colors.splice(indexAdd, 0, colorName);
document.write(colors + "<br>");

// g
var indexDel = prompt("At which index you want to delete?");
var deleteCount = +prompt("How many colors you want to delete?");
colors.splice(indexDel, deleteCount);
document.write(colors + "<br>");


// Question no 10
var scores = [320, 230, 480, 120];
document.write("Scores of Students: " + scores + "<br>");

scores.sort(function(a, b){ return a - b });

document.write("Ordered Scores: " + scores);


// Question no 11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(1, 4);

document.write("Selected Cities: " + selectedCities);


// Question no 12
var arr = ["This", "is", "my", "cat"];
var result = arr.join(" ");

document.write(result);


// Question no 13
var devices = [];
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");

document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");
document.write(devices.shift() + "<br>");


// Question no 14
var devices = [];
devices.push("Keyboard");
devices.push("Mouse");
devices.push("Printer");

document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");
document.write(devices.pop() + "<br>");


// Question no 15
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");
for (var i = 0; i < phones.length; i++) {
    document.write("<option>" + phones[i] + "</option>");
}
document.write("</select>");

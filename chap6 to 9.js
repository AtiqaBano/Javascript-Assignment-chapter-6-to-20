    //   CHAPTER NO 6 TO 9

//  Question no 01
var num = 10;

document.write("Result:<br>");
document.write("The value of a is: " + num + "<br>");
document.write("-----------------------------<br><br>");

document.write("The value of ++a is: " + (++num) + "<br>");
document.write("Now the value of a is: " + num + "<br><br>");

document.write("The value of a++ is: " + (num++) + "<br>");
document.write("Now the value of a is: " + num + "<br><br>");

document.write("The value of --a is: " + (--num) + "<br>");
document.write("Now the value of a is: " + num + "<br><br>");

document.write("The value of a-- is: " + (num--) + "<br>");
document.write("Now the value of a is: " + num + "<br>");


// Question no 02
var a = 2, b = 1;
var result = --a - --b + ++b + b--;

document.write("a is: " + a + "<br>");
document.write("b is: " + b + "<br>");
document.write("result is: " + result + "<br>");

// Question no 03
var userName = prompt("Enter your name:");
alert("Welcome " + userName + "!");

// Question no 04  05
var number = prompt("Enter a number for multiplication table:", 5);

document.write("<h3>Multiplication Table of " + number + "</h3>");

for (var i = 1; i <= 10; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}


// Question no 06
var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");

var totalMarks = 100;

var marks1 = +prompt("Enter obtained marks for " + subject1);
var marks2 = +prompt("Enter obtained marks for " + subject2);
var marks3 = +prompt("Enter obtained marks for " + subject3);

var Obtained = marks1 + marks2 + marks3;
var total = totalMarks * 3;
var percentage = (Obtained / total) * 100;

document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td></tr>");
document.write("<tr><th>Total</th><th>" + total + "</th><th>" + Obtained + "</th></tr>");
document.write("<tr><th colspan='2'>Percentage</th><th>" + percentage + "%</th></tr>");
document.write("</table>");

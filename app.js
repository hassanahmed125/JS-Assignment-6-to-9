//Ques 1:= write a program to take a numeber in a variable do the required, arthematic to display the following result in your browser??

//Answer==>>

//Result==>
 // The value of a is: 10 //

// var a = 10;
// ++a  ;

// document.writeln('NOW THE VALUE OF A IS:', a);

// var a = 11;
// a++ ;

// document.writeln('NOW THE VALUE OF A IS:', a);

// var a = 11;
// a++ ;

// document.writeln('NOW THE VALUE OF A IS:', a);

// var a = 11
// --a; 

// document.writeln('NOW THE VALUE OF A IS:', a);

// var a = 11;
// a--;

// document.writeln('NOW THE VALUE OF A IS:', a);

///=========================//

//Ques 2:= What will be the output in variable a b & result after execution of the following script??

//Answer//==>>

// var a = 2
// var b = 1

// var result = --a -  --b +  ++b  + b--;
//             //(2) -  (1) +  (1) + (1)
//             // 1  -   0  +   2  +  1 ==>> 3
// console.log(result);

//=================////

//Ques 3:= What will be the output in variable a b & result after execution of the following script??

//Answer//==>>

// var a = 2, b = 1;
// var result = --a - --b + ++b + b--; Explain the output at each stage:
// --a;
// --a - --b;
// --a - --b + ++b;
// --a - --b + ++b + b--;

// var a = 2
// var b = 1

// document.writeln("<h2>Explain the output at each stage:</h2>");
// document.writeln("<p>Initial values:</p> a = " + a + ", b = " + b);

// document.writeln("<p>--a:</p>", a); //2//
// document.writeln("<p>--a - --b:</p>", a - b); //1//
// document.writeln("<p>--a - --b + ++b:</p>", a - b + b); // 2//
// document.writeln("<p>--a - --b + ++b + b--:</p>", a - b + b + b); //3//

//=================/////

// // Q3. Write a program that takes input a name from user & greet the user.

// var name = prompt("Enter your Name:");

// alert(`Hello,  ${name} Welcome`);

// var userInput = prompt(
//     "Enter a number to display its multiplication table:",
//     "5"
// );

// // Agar user input nahi de ya khaali de to 5 use karein
// var number = parseInt(userInput);
// if (isNaN(number)) {
//     number = 5;
// }

// document.writeln("<h2>Multiplication Table of " + number + "</h2>");
// for (var i = 1; i <= 10; i++) {
//   document.writeln(number + " x " + i + " = " + number * i + "<br>");
// }


// // Q6. Take
// //     a) Take three subjects name from user and store them in 3 different variables.
// //     b) Total marks for each subject is 100, store it in another variable.
// //     c) Take obtained marks for first subject from user and stored it in different variable.
// //     d) Take obtained marks for remaining 2 subjects from user and store them in variables.
// //     e) Now calculate total marks and percentage and show the result in browser like this.(Hint: user table)

// // (a) Take 3 subjects name from user
//     var subject1 = prompt("Enter name of first subject:");
//     var subject2 = prompt("Enter name of second subject:");
//     var subject3 = prompt("Enter name of third subject:");

//     // (b) Total marks for each subject
//     var totalMarksPerSubject = 100;

//     // (c) Take obtained marks for first subject
//     var marks1 = parseInt(prompt("Enter obtained marks for " + subject1 + ":"));

//     // (d) Take obtained marks for remaining subjects
//     var marks2 = parseInt(prompt("Enter obtained marks for " + subject2 + ":"));
//     var marks3 = parseInt(prompt("Enter obtained marks for " + subject3 + ":"));

//     // (e) Calculate total and percentage
//     var totalMarks = totalMarksPerSubject * 3;
//     var obtainedMarks = marks1 + marks2 + marks3;
//     var percentage = (obtainedMarks / totalMarks) * 100;

//     // Show result in table on browser
//     document.writeln("<h2>Marks Sheet</h2>");
//     document.writeln("<table border='1' cellpadding='5'>");
//     document.writeln("<tr>");
//     document.writeln("<th>Subject</th>");
//     document.writeln("<th>Total Marks</th>");
//     document.writeln("<th>Obtained Marks</th>");
//     document.writeln("</tr>");

//     document.writeln("<tr>");
//     document.writeln("<td>" + subject1 + "</td>");
//     document.writeln("<td>" + totalMarksPerSubject + "</td>");
//     document.writeln("<td>" + marks1 + "</td>");
//     document.writeln("</tr>");

//     document.writeln("<tr>");
//     document.writeln("<td>" + subject2 + "</td>");
//     document.writeln("<td>" + totalMarksPerSubject + "</td>");
//     document.writeln("<td>" + marks2 + "</td>");
//     document.writeln("</tr>");

//     document.writeln("<tr>");
//     document.writeln("<td>" + subject3 + "</td>");
//     document.writeln("<td>" + totalMarksPerSubject + "</td>");
//     document.writeln("<td>" + marks3 + "</td>");
//     document.writeln("</tr>");

//     document.writeln("<tr>");
//     document.writeln("<th colspan='2'>Total Marks</th>");
//     document.writeln("<td>" + obtainedMarks + " / " + totalMarks + "</td>");
//     document.writeln("</tr>");

//     document.writeln("<tr>");
//     document.writeln("<th colspan='2'>Percentage</th>");
//     document.writeln("<td>" + percentage.toFixed(2) + "%</td>");
//     document.writeln("</tr>");

//     document.writeln("</table>");

// CHAPTER 9 TO 11
// USER INPUT & CONDITIONAL STATEMENT

// Exercise 1
var city = prompt("Apna city name enter karein:");

if (city === "Karachi") {
    alert("Welcome to city of lights");
}

// Exercise 2
var gender = prompt("Apna gender enter karein (male/female):");

if (gender === "male") {
    alert("Good Morning Sir.");
} else if (gender === "female") {
    alert("Good Morning Ma’am.");
}

// Exercise 3
var color = prompt("Traffic signal ka color enter karein (Red, Yellow, Green):");

if (color === "Red" || color === "red") {
    alert("Must Stop");
} else if (color === "Yellow" || color === "yellow") {
    alert("Ready to move");
} else if (color === "Green" || color === "green") {
    alert("Move now");
} else {
    alert("Invalid color entered");
}

// Exercise 4
var fuel = prompt("Car mein remaining fuel litres mein enter karein:");

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// Exercise 5
// a
var a = 4;

if (++a === 5) {
    alert("given condition for variable a is true");
}

// b
var b = 82;

if (b++ === 83) {
    alert("given condition for variable b is true");
}

// c
var c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
}

// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

// e
if (true) {
    alert("True");
}

if (false) {
    alert("False");
}

// f
if ("car" < "cat") {
    alert("car is smaller than cat");
}

// Exercise 6
var subject1 = +prompt("Enter marks of Subject 1:");
var subject2 = +prompt("Enter marks of Subject 2:");
var subject3 = +prompt("Enter marks of Subject 3:");
var totalMarks = +prompt("Enter total marks:");

var obtainedMarks = subject1 + subject2 + subject3;
var percentage = (obtainedMarks / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h2>Marks Sheet</h2>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);

// Exercise 7
var secretNumber = 7; // Secret number
var userGuess = +prompt("Guess the secret number (1 to 10):");

if (userGuess === secretNumber) {
    alert("Bingo! Correct answer");
} else if (userGuess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}

// Exercise 8
var number = +prompt("Enter a number:");

if (number % 3 === 0) {
    alert("The number is divisible by 3");
} else {
    alert("The number is not divisible by 3");
}

// Exercise 9
var number = +prompt("Enter a number:");

if (number % 2 === 0) {
    alert("Even number");
} else {
    alert("Odd number");
}

// Exercise 10
var T = +prompt("Temperature enter karein:");

if (T > 40) {
    alert("It is too hot outside.");
} else if (T > 30) {
    alert("The Weather today is Normal.");
} else if (T > 20) {
    alert("Today’s Weather is cool.");
} else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
} else {
    alert("Weather is very cold.");
}

// Exercise 11
var num1 = +prompt("First number enter karein:");
var num2 = +prompt("Second number enter karein:");
var operator = prompt("Operation enter karein (+, -, *, /, %):");

var result;

if (operator === "+") {
    result = num1 + num2;
    alert("Result: " + result);
}

else if (operator === "-") {
    result = num1 - num2;
    alert("Result: " + result);
}

else if (operator === "*") {
    result = num1 * num2;
    alert("Result: " + result);
}

else if (operator === "/") {
    if (num2 !== 0) {
        result = num1 / num2;
        alert("Result: " + result);
    } else {
        alert("Division by zero is not allowed");
    }
}

else if (operator === "%") {
    result = num1 % num2;
    alert("Result: " + result);
}

else {
    alert("Invalid operator");
}

// CHAPTER 12 TO 13
// IF…ELSE & ELSE IF STATEMENT, TESTING SET OF CONDITIONS

// Exercise 1
var input = prompt("Enter a character (number or letter):");

var ascii = input.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    alert("It is a Number");
}
else if (ascii >= 65 && ascii <= 90) {
    alert("It is an Uppercase Letter");
}
else if (ascii >= 97 && ascii <= 122) {
    alert("It is a Lowercase Letter");
}
else {
    alert("Invalid input");
}

// Exercise 2
var num1 = +prompt("First integer enter karein:");
var num2 = +prompt("Second integer enter karein:");

if (num1 > num2) {
    alert(num1 + " is larger number");
}
else if (num2 > num1) {
    alert(num2 + " is larger number");
}
else {
    alert("Both numbers are equal");
}

// Exercise 3
var number = +prompt("Enter a number:");

if (number > 0) {
    alert("The number is positive");
}
else if (number < 0) {
    alert("The number is negative");
}
else {
    alert("The number is zero");
}

// Exercise 4
var char = prompt("Enter a single character:").toLowerCase();

if (
    char === "a" ||
    char === "e" ||
    char === "i" ||
    char === "o" ||
    char === "u"
) {
    alert(true);
} else {
    alert(false);
}

// Exercise 5
var correctPassword = "12345"; // stored password

var userPassword = prompt("Enter your password:");

if (userPassword === "") {
    alert("Please enter your password");
}
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}

// Exercise 6
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);

// Exercise 7
var time = +prompt("Enter time in 24-hour format (e.g. 1900):");

if (time >= 0 && time < 1200) {
    alert("Good Morning");
}
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon");
}
else if (time >= 1700 && time < 2100) {
    alert("Good Evening");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good Night");
}
else {
    alert("Invalid time entered");
}
//problem 1
let multiArray = [ [], [] ];

//problem 2
let matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];

// Display karne ke liye:
for(let i = 0; i < matrix.length; i++){
  document.write(matrix[i].join(" ") + "<br>");
}

//problem 3
for(let i = 1; i <= 10; i++){
  document.write(i + "<br>");
}

//problem 4
let num = +prompt("Enter a number to show its multiplication table");
let len = +prompt("Enter length of multiplication table");

document.write("<h3>Multiplication table of " + num + "</h3>");
document.write("Length " + len + "<br><br>");

for(let i = 1; i <= len; i++){
  document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

//problem 5
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for(let i = 0; i < fruits.length; i++){
  document.write(fruits[i] + "<br>");
}

document.write("<br>");

for(let i = 0; i < fruits.length; i++){
  document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}

//problem 6
// a. Counting: 1 to 15
document.write("<b>Counting:</b> <br>");
for(let i = 1; i <= 15; i++){
  document.write(i + ", ");
}

// b. Reverse counting: 10 to 1
document.write("<br><br><b>Reverse counting:</b> <br>");
for(let i = 10; i >= 1; i--){
  document.write(i + ", ");
}

// c. Even: 0 to 20
document.write("<br><br><b>Even:</b> <br>");
for(let i = 0; i <= 20; i += 2){
  document.write(i + ", ");
}

// d. Odd: 1 to 19
document.write("<br><br><b>Odd:</b> <br>");
for(let i = 1; i < 20; i += 2){
  document.write(i + ", ");
}

// e. Series: 2k to 20k
document.write("<br><br><b>Series:</b> <br>");
for(let i = 2; i <= 20; i += 2){
  document.write(i + "k, <br>");
}


//problem 7
let bakeryItem = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
userInput = userInput.toLowerCase();

let found = false;
let index = -1;

for(let i = 0; i < bakeryItem.length; i++){
  if(bakeryItem[i] === userInput){
    found = true;
    index = i;
    break;
  }
}

if(found){
  document.write(userInput + " is <b>available</b> at index " + index + " in our bakery");
} else {
  document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery");
}

//problem 8
let numbers = [24, 53, 78, 91, 12];
let largest = numbers[0];

for(let i = 1; i < numbers.length; i++){
  if(numbers[i] > largest){
    largest = numbers[i];
  }
}

document.write("Array items: " + numbers.join(",") + "<br>");
document.write("The largest number is " + largest);

//problrm 9
let A = [24, 53, 78, 91, 12];
let smallest = A[0];

for(let i = 1; i < A.length; i++){
  if(A[i] < smallest){
    smallest = A[i];
  }
}

document.write("Array items: " + A.join(",") + "<br>");
document.write("The smallest number is " + smallest);


//problem 10
for(let i = 5; i <= 100; i += 5){
  document.write(i + ", ");
}
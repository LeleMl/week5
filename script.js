// 🎯 PART 1: JavaScript Basics
// Variable declaration and conditionals
let userName = "";

// Function to greet user (uses conditionals + DOM)
function greetUser() {
  userName = document.getElementById("nameInput").value;

  if (userName.trim() === "") {
    document.getElementById("greeting").textContent = "Please enter your name.";
  } else {
    document.getElementById("greeting").textContent = `Hello, ${userName}! Welcome 😊`;
  }
}

// ❤ PART 2: Functions
// Reusable function to add two numbers
function calculateTotal() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("sumOutput").textContent = "Please enter valid numbers.";
    return;
  }

  let sum = num1 + num2;
  document.getElementById("sumOutput").textContent = `Sum: ${sum}`;
}

// Another custom function to toggle theme
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

// 🔁 PART 3: Loops
// For loop: Countdown from 5 to 1
function showCountdown() {
  const list = document.getElementById("countdownList");
  list.innerHTML = "";

  for (let i = 5; i > 0; i--) {
    let item = document.createElement("li");
    item.textContent = `Countdown: ${i}`;
    list.appendChild(item);
  }
}

// Array + forEach loop
function listFruits() {
  const fruits = ["Apple", "Banana", "Mango", "Grape", "Orange"];
  const list = document.getElementById("fruitList");
  list.innerHTML = "";

  fruits.forEach(fruit => {
    let li = document.createElement("li");
    li.textContent = fruit;
    list.appendChild(li);
  });
}

// 🌐 PART 4: DOM Interactions
// DOM used in: greetUser(), calculateTotal(), toggleTheme(), showCountdown(), listFruits()
// Includes: getElementById, textContent, classList.toggle, createElement, appendChild


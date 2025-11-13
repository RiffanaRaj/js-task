function convertTemp(value, type) {
  if (type === "C") {
    //  Celsius to Fahrenheit
    return (value * 9/5) + 32;
  } else if (type === "F") {
    //  Fahrenheit to Celsius
    return (value - 32) * 5/9;
  } else {
    return "Invalid type";
  }
}

console.log(convertTemp(25, "C")); 
console.log(convertTemp(77, "F")); 

//2.captalizing the word:-
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeWords("hey hai"));

// 3.toggle button task:-
const btn = document.getElementById("toggleBtn");

btn.addEventListener("click", () => {
  if (btn.textContent === "ON") {
    btn.textContent = "OFF";
  } else {
    btn.textContent = "ON";
  }
});



//4. Find second largest number:-

function findSecondLargest(arr) {

  if (arr.length < 2) {
    return "Need at least two numbers";
  }

  let largest = arr[0];
  let second = -Infinity;

  for (let i = 1; i < arr.length; i++) {
    let num = arr[i];

    if (num > largest) {
      // new largest found
      second = largest;
      largest = num;
    } 
    else if (num > second && num < largest) {
      // between largest and second
      second = num;
    }
  }

  if (second === -Infinity) {
    return "No second largest number";
  }

  return second;
}

console.log(findSecondLargest([10, 20, 5, 8, 20])); 

//5. To-do list:-
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

//  add new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;

  // Toggle completed (strike-through)
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}

// Add task when button is clicked
addBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});





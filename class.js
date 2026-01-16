// function sum(a, b) {
//   return a + b;
// }
// console.log(sum(4, 7));

let taskResult = document.getElementById("task");
let dateResult = document.getElementById("date");
let submitResult = document.getElementById("submit");
let table = document.querySelector("table");

submitResult.addEventListener("click", myFunc);

function myFunc(event) {
  event.preventDefault();
  console.log("hello");

  // Get input values
  let taskText = taskResult.value.trim();
  let dateText = dateResult.value.trim();

  //Validate
  if (!taskText || !dateText) {
    alert("Please enter both task and date");
    return;
  }
  // New table row
  let newRow = document.createElement("tr");

  // task cell
  let taskCell = document.createElement("td");
  taskCell.textContent = taskText;

  // new date cell
  let dateCell = document.createElement("td");
  dateCell.textContent = dateText;

  // delete cell and button
  let deleteCell = document.createElement("td");
  let deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "delete-btn";

  deleteButton.addEventListener("click", deleteBtnFunc);
  function deleteBtnFunc() {
    newRow.remove();
  }
  deleteCell.appendChild(deleteButton);

  // Add cells to the row
  newRow.appendChild(taskCell);
  newRow.appendChild(dateCell);
  newRow.appendChild(deleteCell);

  // Add row to table
  table.appendChild(newRow);

  // Clear inputs
  taskResult.value = "";
  dateResult.value = "";
}

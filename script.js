var entries = JSON.parse(localStorage.getItem("entries")) || [];
var editId = null;

var form = document.getElementById("entry-form");
var descriptionInput = document.getElementById("description");
var amountInput = document.getElementById("amount");
var typeInput = document.getElementById("type");
var entryList = document.getElementById("entry-list");

var totalIncomeEl = document.getElementById("total-income");
var totalExpenseEl = document.getElementById("total-expense");
var netBalanceEl = document.getElementById("net-balance");

var filters = document.querySelectorAll("input[name='filter']");
var resetBtn = document.getElementById("reset-btn");

function saveData() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

function renderEntries(filter) {
  if (!filter) filter = "all";

  entryList.innerHTML = "";

  var i;
  for (i = 0; i < entries.length; i++) {
    if (filter !== "all" && entries[i].type !== filter) continue;

    var li = document.createElement("li");
    li.className = "entry " + entries[i].type;

    li.innerHTML =
      "<span>" + entries[i].description + " - ₹" + entries[i].amount + "</span>" +
      "<div>" +
        "<button class='edit' onclick='editEntry(" + entries[i].id + ")'>Edit</button>" +
        "<button class='delete' onclick='deleteEntry(" + entries[i].id + ")'>Delete</button>" +
      "</div>";

    entryList.appendChild(li);
  }

  updateSummary();
}

function updateSummary() {
  var income = 0;
  var expense = 0;
  var i;

  for (i = 0; i < entries.length; i++) {
    if (entries[i].type === "income") income += entries[i].amount;
    else expense += entries[i].amount;
  }

  totalIncomeEl.innerHTML = "₹" + income;
  totalExpenseEl.innerHTML = "₹" + expense;
  netBalanceEl.innerHTML = "₹" + (income - expense);
}

form.onsubmit = function (e) {
  e.preventDefault();

  var description = descriptionInput.value.trim();
  var amount = Number(amountInput.value);
  var type = typeInput.value;

  if (!description || isNaN(amount)) return;

  if (editId !== null) {
    var i;
    for (i = 0; i < entries.length; i++) {
      if (entries[i].id === editId) {
        entries[i].description = description;
        entries[i].amount = amount;
        entries[i].type = type;
        break;
      }
    }
    editId = null;
  } else {
    entries.push({
      id: new Date().getTime(),
      description: description,
      amount: amount,
      type: type
    });
  }

  saveData();
  form.reset();
  renderEntries(getCurrentFilter());
};

function editEntry(id) {
  var i;
  for (i = 0; i < entries.length; i++) {
    if (entries[i].id === id) {
      descriptionInput.value = entries[i].description;
      amountInput.value = entries[i].amount;
      typeInput.value = entries[i].type;
      editId = id;
      break;
    }
  }
}

function deleteEntry(id) {
  var newEntries = [];
  var i;

  for (i = 0; i < entries.length; i++) {
    if (entries[i].id !== id) newEntries.push(entries[i]);
  }

  entries = newEntries;
  saveData();
  renderEntries(getCurrentFilter());
}

var j;
for (j = 0; j < filters.length; j++) {
  filters[j].onclick = function () {
    renderEntries(this.value);
  };
}

resetBtn.onclick = function () {
  form.reset();
  editId = null;
};

function getCurrentFilter() {
  var i;
  for (i = 0; i < filters.length; i++) {
    if (filters[i].checked) return filters[i].value;
  }
  return "all";
}

renderEntries();

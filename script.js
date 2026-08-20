const products = {
  "iphone 15": { name: "iPhone 15", category: "Smartphone", price: 69999, currency: "INR" },
  "samsung s24": { name: "Samsung Galaxy S24", category: "Smartphone", price: 74999, currency: "INR" },
  "macbook air": { name: "MacBook Air", category: "Laptop", price: 99999, currency: "INR" }
};

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const resultContent = document.querySelector("#resultContent");
const resultStatus = document.querySelector("#resultStatus");
const activityList = document.querySelector("#activityList");
const clearButton = document.querySelector("#clearButton");

function formatPrice(price, currency) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(price);
}

function renderResult(tool, title, detail, result) {
  resultStatus.textContent = "Complete";
  resultStatus.style.color = "#72951e";
  resultContent.className = "result-content";
  resultContent.innerHTML = `
    <div class="result-output">
      <div class="tool-label">${tool} selected</div>
      <p class="big-result">${result}</p>
      <div class="detail"><strong>${title}</strong> &middot; ${detail}</div>
    </div>`;
}

function addActivity(task, tool) {
  const empty = activityList.querySelector(".activity-empty");
  if (empty) empty.remove();
  const event = document.createElement("div");
  event.className = "activity-event";
  event.innerHTML = `<span class="event-dot"></span><div><strong>${tool}</strong><span>${task}</span></div>`;
  activityList.prepend(event);
}

function runTask(task) {
  const normalized = task.toLowerCase();
  const numbers = normalized.match(/-?\d+(?:\.\d+)?/g);
  const product = Object.keys(products).find((name) => normalized.includes(name));

  resultStatus.textContent = "Running";
  resultStatus.style.color = "#c07d27";
  resultContent.className = "result-content empty-state";
  resultContent.innerHTML = `<div class="empty-icon">&#8230;</div><p>Agent is choosing a tool...</p><span>Inspecting the task and preparing a response.</span>`;

  window.setTimeout(() => {
    if (product) {
      const item = products[product];
      renderResult("product_info", item.name, `${item.category} &middot; ${formatPrice(item.price, item.currency)}`, formatPrice(item.price, item.currency));
      addActivity(task, "product_info");
      return;
    }
    if (numbers && numbers.length >= 2 && /add|sum|plus|total/.test(normalized)) {
      const [first, second] = numbers.map(Number);
      renderResult("add_numbers", `${first} + ${second}`, "Addition completed", String(first + second));
      addActivity(task, "add_numbers");
      return;
    }
    resultStatus.textContent = "Needs input";
    resultContent.className = "result-content empty-state";
    resultContent.innerHTML = `<div class="empty-icon">?</div><p>Try a supported task.</p><span>Ask to add two numbers or look up iPhone 15, Samsung S24, or MacBook Air.</span>`;
  }, 420);
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const task = taskInput.value.trim();
  if (task) runTask(task);
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    taskInput.value = button.dataset.prompt;
    taskInput.focus();
  });
});

clearButton.addEventListener("click", () => {
  taskInput.value = "";
  resultStatus.textContent = "Waiting";
  resultStatus.style.color = "";
  resultContent.className = "result-content empty-state";
  resultContent.innerHTML = `<div class="empty-icon">&#10024;</div><p>Your next result will appear here.</p><span>The selected tool and its output stay visible for easy inspection.</span>`;
});

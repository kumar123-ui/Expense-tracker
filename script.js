let transactions = JSON.parse(localStorage.getItem("data")) || [];

function updateUI() {
  let balance = 0, income = 0, expense = 0;
  const list = document.getElementById("list");
  list.innerHTML = "";

  let categories = {};

  transactions.forEach(t => {
    balance += t.amount;

    if (t.amount > 0) income += t.amount;
    else expense += t.amount;

    categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);

    let li = document.createElement("li");
    li.innerText = `${t.text} : ₹${t.amount}`;
    list.appendChild(li);
  });

  document.getElementById("balance").innerText = balance;
  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;

  updateChart(categories);
  localStorage.setItem("data", JSON.stringify(transactions));
}

function addTransaction() {
  const text = document.getElementById("text").value;
  const amount = parseInt(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  if (!text || !amount) return alert("Enter valid data");

  transactions.push({ text, amount, category });
  updateUI();
}

let chart;

function updateChart(data) {
  const ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(data),
      datasets: [{
        data: Object.values(data)
      }]
    }
  });
}

updateUI();

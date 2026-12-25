const STORAGE_KEY = "payZoneDemo";

let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  balance: 1250,
  deposit: 0,
  withdraw: 0,
  transactions: []
};

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function updateBalance() {
  document.querySelectorAll("#balance, .balance").forEach(el => {
    el.textContent = "₹" + data.balance;
  });
}

function addTransaction(type, amount) {
  data.transactions.push({
    type: type,
    amount: amount,
    date: new Date().toLocaleString()
  });

  saveData();
  updateBalance();
}

function demoDeposit(amount) {
  amount = Number(amount);

  if (amount <= 0 || !Number.isFinite(amount)) {
    alert("Sahi amount dalein");
    return;
  }

  data.balance += amount;
  data.deposit += amount;

  addTransaction("Demo Deposit", amount);
  alert("Demo deposit successful!");
}

function demoWithdraw(amount) {
  amount = Number(amount);

  if (amount <= 0 || !Number.isFinite(amount)) {
    alert("Sahi amount dalein");
    return;
  }

  if (amount > data.balance) {
    alert("Insufficient balance!");
    return;
  }

  data.balance -= amount;
  data.withdraw += amount;

  addTransaction("Demo Withdraw", amount);
  alert("Demo withdrawal successful!");
}

document.addEventListener("DOMContentLoaded", function() {
  updateBalance();

  document.querySelectorAll("#depositForm").forEach(form => {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      const amount = form.querySelector("input").value;
      demoDeposit(amount);
      form.reset();
    });
  });

  document.querySelectorAll("#withdrawForm").forEach(form => {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      const amount = form.querySelector("input").value;
      demoWithdraw(amount);
      form.reset();
    });
  });
});

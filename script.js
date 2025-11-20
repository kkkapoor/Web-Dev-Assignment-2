let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const totalSpan = document.getElementById("total");

function updateUI() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        total += Number(exp.amount);

        const li = document.createElement("li");
        li.innerHTML = `
            ${exp.title} - ₹${exp.amount} (${exp.date})
            <button class="deleteBtn" onclick="deleteExpense(${index})">X</button>
        `;

        expenseList.appendChild(li);
    });

    totalSpan.textContent = total;
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    updateUI();
}

addBtn.addEventListener("click", () => {
    const title = titleInput.value;
    const amount = amountInput.value;
    const date = dateInput.value;

    if (!title || !amount || !date) {
        alert("Please fill all fields");
        return;
    }

    expenses.push({ title, amount, date });

    titleInput.value = "";
    amountInput.value = "";
    dateInput.value = "";

    updateUI();
});

updateUI();


/* =================================
   SMART MONEY TRACKER
   ระบบจัดการรายรับรายจ่าย
================================= */

// 1. เรียกใช้งาน HTML Elements

const form = document.getElementById("transaction-form");

const descriptionInput =
    document.getElementById("description");

const amountInput =
    document.getElementById("amount");

const typeInput =
    document.getElementById("type");

const incomeDisplay =
    document.getElementById("total-income");

const expenseDisplay =
    document.getElementById("total-expense");

const balanceDisplay =
    document.getElementById("total-balance");

const transactionList =
    document.getElementById("transaction-list");


// 2. โหลดข้อมูลจาก LocalStorage

function loadTransactions() {

    try {
        const savedData =
            localStorage.getItem("smartMoneyTransactions");

        const data = savedData
            ? JSON.parse(savedData)
            : [];

        return Array.isArray(data) ? data : [];

    } catch (error) {
        console.error("ไม่สามารถโหลดข้อมูลได้", error);
        return [];
    }
}

let transactions = loadTransactions();


// 3. บันทึกข้อมูลลง LocalStorage

function saveTransactions() {

    try {

        localStorage.setItem(
            "smartMoneyTransactions",
            JSON.stringify(transactions)
        );

    } catch (error) {

        alert("ไม่สามารถบันทึกข้อมูลได้ กรุณาตรวจสอบพื้นที่จัดเก็บ");

        console.error(error);
    }
}


// 4. จัดรูปแบบตัวเลขเป็นเงินบาท

function formatMoney(number) {

    return new Intl.NumberFormat("th-TH", {
        style: "currency",
        currency: "THB"
    }).format(number);

}


// 5. คำนวณรายรับ รายจ่าย และเงินคงเหลือ

function updateDashboard() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(item) {

        if (item.type === "income") {
            income += item.amount;
        }

        if (item.type === "expense") {
            expense += item.amount;
        }

    });

    const balance = income - expense;

    incomeDisplay.textContent = formatMoney(income);

    expenseDisplay.textContent = formatMoney(expense);

    balanceDisplay.textContent = formatMoney(balance);

}


// 6. แสดงประวัติรายการ

function displayTransactions() {

    transactionList.replaceChildren();

    if (transactions.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";

        emptyMessage.textContent = "ยังไม่มีรายการ";

        transactionList.appendChild(emptyMessage);

        return;
    }

    transactions.forEach(function(item) {

        const row = document.createElement("div");

        row.className = "transaction-item";

        const details = document.createElement("div");

        const title = document.createElement("p");

        title.textContent = item.description;

        const date = document.createElement("small");

        date.textContent = item.date;

        details.appendChild(title);

        details.appendChild(date);

        const actions = document.createElement("div");

        actions.className = "transaction-amount";

        const amount = document.createElement("p");

        const sign = item.type === "income" ? "+" : "-";

        amount.textContent =
            sign + formatMoney(item.amount);

        amount.style.color =
            item.type === "income" ? "#168653" : "#dc5555";

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";

        deleteButton.textContent = "ลบ";

        deleteButton.addEventListener("click", function() {

            deleteTransaction(item.id);

        });

        actions.appendChild(amount);

        actions.appendChild(deleteButton);

        row.appendChild(details);

        row.appendChild(actions);

        transactionList.appendChild(row);

    });

}


// 7. เพิ่มรายการใหม่

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {

        alert("กรุณากรอกข้อมูลให้ถูกต้อง");

        return;
    }

    const newTransaction = {

        id: Date.now().toString() +
            Math.random().toString(36).slice(2),

        description: description,

        amount: amount,

        type: type,

        date: new Date().toLocaleDateString("th-TH")

    };

    transactions.unshift(newTransaction);

    saveTransactions();

    renderApp();

    form.reset();

});


// 8. ลบรายการ

function deleteTransaction(id) {

    const confirmed = confirm(
        "คุณต้องการลบรายการนี้หรือไม่?"
    );

    if (!confirmed) {
        return;
    }

    transactions = transactions.filter(function(item) {

        return item.id !== id;

    });

    saveTransactions();

    renderApp();

}


// 9. อัปเดตหน้าจอทั้งหมด

function renderApp() {

    updateDashboard();

    displayTransactions();

}


// 10. เริ่มต้นเว็บไซต์

renderApp();

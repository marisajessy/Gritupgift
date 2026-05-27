//inputs
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');

//button
const addBtn = document.getElementById('addBtn');

//list
const transactionList = document.getElementById('transactions');

//totals
const balance = document.getElementById('balance');
const incomeText = document.getElementById('incomeTotal');
const expenseText = document.getElementById('expenseTotal');

//array
let transactions = [];

//add transaction
addBtn.addEventListener('click', function() {

    //get values
    const title = titleInput.value;
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    //check inputs
    if (title === "" || amount === 0) {
        alert ("Please enter a title and amount");
        return;
    }

    //create object
    const transaction = {
        title : title,
        amount: amount,
        type: type
    };

    //add to array 
    transactions.push(transaction);

    //save to local storage
    saveTransactions();

    //show transaction
    showTransactions();
     
    //clear inputs
    titleInput.value = "";
    amountInput.value = "";
    typeInput.value = "";
});

// Save transactions to localStorage
function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Load transactions from localStorage
function loadTransactions() {
    const stored = localStorage.getItem('transactions');
    if (stored) {
        transactions = JSON.parse(stored);
    }
}

//show everything
function showTransactions() {
    
    //clear list
    transactionList.innerHTML = "";

    //variables
    let income = 0;
    let expense = 0;

    //loop array 
    transactions.forEach(function(transaction) {
        //create list item
        const li = document.createElement('li');

        //text 
        li.textContent = 
        transaction.title + " - " +
        transaction.amount + " Kr ("+
        transaction.type + ")";

        //delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener('click', function() {
            //remove from array
            transactions = transactions.filter(t => t !== transaction);
            saveTransactions();
            //update display
            showTransactions();
        });
        li.appendChild(deleteBtn);
        //add li to dom
        transactionList.appendChild(li);

        //totals
        if (transaction.type === "income") {
            income += transaction.amount;
        } else if (transaction.type === "expense") {
            expense += transaction.amount;
        }

    });

    console.log("Income: " + income);
    console.log("Expense: " + expense);
    console.log("Balance: " + (income - expense));
    console.log("Total Transactions: " + transactions.length);
    

    //update totals
    balance.textContent = "Balance: " + (income - expense) + " Kr";
    incomeText.textContent = "Income: " + income + " Kr";
    expenseText.textContent = "Expense: " + expense + " Kr";
}

// Initial load
loadTransactions();
showTransactions();
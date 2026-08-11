const expenseList=
document.getElementById("expense-list");

const balance=
document.getElementById("balance");

let expenses=
JSON.parse(
localStorage.getItem("expenses")
) || [];

function updateUI(){

expenseList.innerHTML="";

let total=0;

expenses.forEach((expense,index)=>{

total += expense.amount;

const li=document.createElement("li");

li.innerHTML=`

<span>
${expense.desc}
<br>
₹${expense.amount}
</span>

<button class="delete"
onclick="deleteExpense(${index})">

<i class="fa-solid fa-trash"></i>

</button>

`;

expenseList.appendChild(li);

});

balance.innerText=`₹${total}`;

localStorage.setItem(
"expenses",
JSON.stringify(expenses)
);
}

function addExpense(){

const desc=
document.getElementById("desc").value;

const amount=
parseFloat(
document.getElementById("amount").value
);

if(desc=="" || isNaN(amount)){

alert("Please enter valid data");

return;
}

expenses.push({
desc,
amount
});

document.getElementById(
"desc"
).value="";

document.getElementById(
"amount"
).value="";

updateUI();
}

function deleteExpense(index){

expenses.splice(index,1);

updateUI();
}

updateUI();
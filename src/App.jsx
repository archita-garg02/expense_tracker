import { ExpenseForm, ExpenseTable } from "./components";
import expenseData from "../expenseData";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useLocalStorage(
    "expenses",
    expenseData
  );

  const [expense, setExpense] = useLocalStorage("expense", {
    title: "",
    category: "",
    amount: "",
  });

  const [editingRowId, setEditingRowId] = useLocalStorage(
    "editingRowId",
    ""
  );

  // Reset expenses to default data
  function handleReset() {
    const confirmReset = window.confirm(
      "Are you sure you want to reset all expenses?"
    );

    if (!confirmReset) return;

    setExpenses(expenseData);
    setExpense({
      title: "",
      category: "",
      amount: "",
    });
    setEditingRowId("");
  }

  // Refresh page
  function handleRefresh() {
    window.location.reload();
  }

  return (
    <main>
      <div className="app-header">
        <div>
          <p className="app-subtitle">PERSONAL FINANCE</p>
          <h1>Track Your Expense</h1>
          <p className="app-description">
            Manage your daily expenses easily and keep track of your spending.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="reset-btn"
            onClick={handleReset}
          >
            ↻ Reset
          </button>

          <button
            type="button"
            className="refresh-btn"
            onClick={handleRefresh}
          >
            ⟳ Refresh
          </button>
        </div>
      </div>

      <div className="expense-tracker">
        <section className="form-card">
          <div className="card-heading">
            <div className="heading-icon">＋</div>

            <div>
              <h2>
                {editingRowId ? "Edit Expense" : "Add Expense"}
              </h2>

              <p>
                {editingRowId
                  ? "Update your expense details"
                  : "Enter your expense details"}
              </p>
            </div>
          </div>

          <ExpenseForm
            setExpenses={setExpenses}
            expense={expense}
            setExpense={setExpense}
            editingRowId={editingRowId}
            setEditingRowId={setEditingRowId}
          />

          {editingRowId && (
            <button
              type="button"
              className="cancel-edit-btn"
              onClick={() => {
                setEditingRowId("");
                setExpense({
                  title: "",
                  category: "",
                  amount: "",
                });
              }}
            >
              Cancel Editing
            </button>
          )}
        </section>

        <section className="table-card">
          <div className="table-header">
            <div>
              <h2>Your Expenses</h2>
              <p>View, filter and manage your expenses</p>
            </div>

            <div className="expense-count">
              {expenses.length} {expenses.length === 1 ? "entry" : "entries"}
            </div>
          </div>

          <ExpenseTable
            expenses={expenses}
            setExpenses={setExpenses}
            setExpense={setExpense}
            setEditingRowId={setEditingRowId}
          />
        </section>
      </div>
    </main>
  );
}

export default App;
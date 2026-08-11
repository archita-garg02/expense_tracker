import { useState } from "react";
import useFilter from "../hooks/useFilter";

export default function ExpenseTable({
  expenses,
  setExpenses,
  setExpense,
  setEditingRowId,
}) {
  const [filteredExpenses, setQuery, query] = useFilter(
    expenses,
    (data) => data.category
  );

  const [sortType, setSortType] = useState("");

  // Calculate total
  const totalAmount = filteredExpenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  // Delete expense
  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );

    // If deleted expense was being edited
    setEditingRowId("");
    setExpense({
      title: "",
      category: "",
      amount: "",
    });
  }

  // Edit expense
  function handleEdit(expense) {
    setExpense({
      title: expense.title,
      category: expense.category,
      amount: expense.amount,
    });

    setEditingRowId(expense.id);

    // Scroll to form
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Sort expenses without modifying original array
  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => {
      if (sortType === "title-asc") {
        return a.title.localeCompare(b.title);
      }

      if (sortType === "title-desc") {
        return b.title.localeCompare(a.title);
      }

      if (sortType === "amount-asc") {
        return Number(a.amount) - Number(b.amount);
      }

      if (sortType === "amount-desc") {
        return Number(b.amount) - Number(a.amount);
      }

      return 0;
    }
  );

  function clearSort() {
    setSortType("");
  }

  return (
    <div className="table-wrapper">
      <div className="filter-bar">
        <div className="filter-group">
          <label htmlFor="category-filter">
            Filter by category
          </label>

          <select
            id="category-filter"
            value={query}
            onChange={(e) =>
              setQuery(e.target.value.toLowerCase())
            }
          >
            <option value="">All Categories</option>
            <option value="grocery">Grocery</option>
            <option value="clothes">Clothes</option>
            <option value="bills">Bills</option>
            <option value="education">Education</option>
            <option value="medicine">Medicine</option>
          </select>
        </div>

        <div className="sort-group">
          <label htmlFor="sort-expenses">
            Sort by
          </label>

          <select
            id="sort-expenses"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="">Default</option>
            <option value="title-asc">
              Title: A → Z
            </option>
            <option value="title-desc">
              Title: Z → A
            </option>
            <option value="amount-asc">
              Amount: Low → High
            </option>
            <option value="amount-desc">
              Amount: High → Low
            </option>
          </select>
        </div>

        {sortType && (
          <button
            type="button"
            className="clear-sort-btn"
            onClick={clearSort}
          >
            Clear Sort
          </button>
        )}
      </div>

      {sortedExpenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">₹</div>

          <h3>No expenses found</h3>

          <p>
            Add a new expense or change your filter.
          </p>
        </div>
      ) : (
        <div className="responsive-table">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {sortedExpenses.map(
                ({ id, title, category, amount }) => (
                  <tr key={id}>
                    <td>
                      <span className="expense-title">
                        {title}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`category-badge ${category.toLowerCase()}`}
                      >
                        {category}
                      </span>
                    </td>

                    <td>
                      <span className="amount">
                        ₹{Number(amount).toLocaleString("en-IN")}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          type="button"
                          className="edit-btn"
                          onClick={() =>
                            handleEdit({
                              id,
                              title,
                              category,
                              amount,
                            })
                          }
                        >
                          ✎ Edit
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => handleDelete(id)}
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}

              <tr className="total-row">
                <td>
                  <strong>Total</strong>
                </td>

                <td>
                  <button
                    type="button"
                    className="clear-sort"
                    onClick={clearSort}
                  >
                    Clear Sort
                  </button>
                </td>

                <td>
                  <strong className="total-amount">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </strong>
                </td>

                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
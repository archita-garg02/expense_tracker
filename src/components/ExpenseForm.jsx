import { useState } from "react";

import Input from "./Input";
import Select from "./Select";

const options = [
  "Grocery",
  "Clothes",
  "Bills",
  "Education",
  "Medicine",
];

const validationConfig = {
  title: [
    { required: true, message: "Title is required" },
    {
      minLength: 3,
      message: "Title should be at least 5 characters long",
    },
    {
      type: "string",
      message: "Title should only contain alphabetics",
    },
  ],

  category: [
    {
      required: true,
      message: "Category is required",
    },
  ],

  amount: [
    {
      required: true,
      message: "Amount is required",
    },
    {
      type: "number",
      message: "Amount can only be number",
    },
  ],
};

const NUMBER_REGEX = /\d/;

export default function ExpenseForm({
  editingRowId,
  expense,
  setExpense,
  setExpenses,
  setEditingRowId,
}) {
  const [errors, setErrors] = useState({});

  function validate(formData) {
    const errorsData = {};

    Object.entries(formData).forEach(([key, value]) => {
      validationConfig[key].some((rule) => {
        if (rule.required && !value) {
          errorsData[key] = rule.message;
          return true;
        }

        if (rule.minLength && value.length < rule.minLength) {
          errorsData[key] = rule.message;
          return true;
        }

        if (rule.type === "number" && isNaN(+value)) {
          errorsData[key] = rule.message;
          return true;
        }

        if (rule.type === "string" && NUMBER_REGEX.test(value)) {
          errorsData[key] = rule.message;
          return true;
        }

        return false;
      });
    });

    setErrors(errorsData);

    return errorsData;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validateResult = validate(expense);

    if (Object.keys(validateResult).length) return;

    if (editingRowId) {
      setExpenses((prev) =>
        prev.map((exp) => {
          if (exp.id === editingRowId) {
            return {
              ...exp,
              ...expense,
              amount: +expense.amount,
            };
          }

          return exp;
        })
      );

      setEditingRowId("");
    } else {
      setExpenses((prev) => [
        ...prev,
        {
          ...expense,
          amount: +expense.amount,
          id: crypto.randomUUID(),
        },
      ]);
    }

    setExpense({
      title: "",
      category: "",
      amount: "",
    });
  }

  function handleOnChange(e) {
    const { name, value } = e.target;

    if (name === "amount") {
      if (NUMBER_REGEX.test(value)) {
        setExpense((prev) => ({
          ...prev,
          [name]: value,
        }));
      }

      return;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setExpense((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <Input
        label="Expense title"
        id="title"
        name="title"
        value={expense.title}
        onChange={handleOnChange}
        error={errors.title}
      />

      <Select
        label="Category"
        id="category"
        value={expense.category}
        onChange={handleOnChange}
        defaultOption="Select category"
        options={options}
        error={errors.category}
      />

      <Input
        label="Amount"
        id="amount"
        name="amount"
        value={expense.amount}
        onChange={handleOnChange}
        error={errors.amount}
      />

      <button className="add-btn">
        {editingRowId ? "Save Changes" : "Add Expense"}
      </button>
    </form>
  );
}
# 💰 Expense Tracker

A responsive **Expense Tracker web application built with React.js** for managing daily expenses.

The application allows users to add, edit, delete, filter, and sort expenses. Expense data is persisted using **Local Storage**, so it remains available after refreshing the browser.

---

## ✨ Features

- ➕ Add new expenses
- ✏️ Edit existing expenses
- 🗑️ Delete expenses
- 💾 Persistent expense data using Local Storage
- 🔄 Data remains available after page refresh
- 🔍 Filter expenses by category
- 📊 Sort expenses by:
  - Title — Ascending
  - Title — Descending
  - Amount — Ascending
  - Amount — Descending
- 💰 Automatically calculate total expenses
- 🧹 Clear sorting
- ✅ Form validation
- ⚠️ Validation error messages
- 🖱️ Context menu for expense actions
- 📱 Responsive design
- 🎨 Clean and user-friendly interface

---

## 🛠️ Tech Stack

### Frontend

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

### React Concepts Used

- Components
- Props
- State
- `useState`
- Custom Hooks
- `useLocalStorage`
- `useFilter`
- Event Handling
- Conditional Rendering
- Form Handling
- Form Validation
- Context Menu Events

### JavaScript Concepts Used

- `map()`
- `filter()`
- `reduce()`
- `sort()`
- `Object.entries()`
- Destructuring
- Spread Operator
- Arrow Functions
- Callback Functions
- Local Storage API
- `crypto.randomUUID()`

---

## 📂 Project Structure

```text
expense-tracker/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── ContextMenu.jsx
│   │   ├── ExpenseForm.jsx
│   │   ├── ExpenseTable.jsx
│   │   ├── Input.jsx
│   │   ├── Select.jsx
│   │   └── index.js
│   │
│   ├── hooks/
│   │   ├── useFilter.js
│   │   └── useLocalStorage.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── expenseData.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/archita-garg02/expense_tracker.git
```

### 2. Navigate to the project directory

```bash
cd expense_tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

---

## 📋 Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server.

### Production Build

```bash
npm run build
```

Creates an optimized production build.

### Preview

```bash
npm run preview
```

Previews the production build locally.

### Lint

```bash
npm run lint
```

Runs ESLint to check the project for code-quality issues.

---

## 🧠 How It Works

### Add an Expense

The user enters:

- Expense title
- Category
- Amount

After submitting the form, a new expense is added to the list.

### Edit an Expense

An existing expense can be selected and updated. The application uses the expense's unique ID to identify and update the correct entry.

### Delete an Expense

An expense can be removed from the tracker. The updated expense list is also persisted in Local Storage.

### Filter Expenses

Expenses can be filtered by category.

Available categories:

- Grocery
- Clothes
- Bills
- Education
- Medicine

### Sort Expenses

Expenses can be sorted using the controls in the table.

#### Title

```text
A → Z
Z → A
```

#### Amount

```text
Low → High
High → Low
```

### Total Expense

The application calculates the total amount of the currently displayed expenses using JavaScript's `reduce()` method.

Example:

```javascript
const totalAmount = expenses.reduce(
  (total, expense) => total + expense.amount,
  0
);
```

---

## 💾 Local Storage

The application uses the browser's **Local Storage** to persist expense information.

A custom hook named `useLocalStorage` synchronizes React state with Local Storage, allowing expenses to remain available after a browser refresh.

---

## 🔍 Form Validation

The expense form validates user input before submitting.

Examples include:

- Title is required
- Title must meet the minimum length
- Title should not contain numbers
- Category is required
- Amount is required
- Amount must be a valid number

Validation errors are displayed next to the relevant input.

---

## 🧩 Custom Hooks

### `useLocalStorage`

Responsible for storing and retrieving React state from Local Storage.

```text
src/hooks/useLocalStorage.js
```

### `useFilter`

Provides reusable filtering logic for the expense list.

```text
src/hooks/useFilter.js
```

Custom hooks help keep application logic reusable and organized.

---

## 🎯 Learning Objectives

This project was created to practice:

- React component architecture
- Props and state management
- `useState`
- Custom Hooks
- Form handling
- Form validation
- Event handling
- Array methods
- Local Storage
- Sorting and filtering
- Responsive UI development
- Reusable components

---

## 🚀 Future Improvements

Possible future enhancements:

- 📊 Expense charts and analytics
- 📅 Date-wise expense tracking
- 🔎 Search expenses
- 💰 Monthly budget management
- 📈 Spending statistics
- 🌙 Dark/Light mode
- 📤 Export expenses to CSV
- 🔐 User authentication
- ☁️ Backend database integration
- 📱 React Native mobile version

---

## 👩‍💻 Author

### Archita Garg

Computer Science Engineering Student

**GitHub:**  
https://github.com/archita-garg02

**Project Repository:**  
https://github.com/archita-garg02/expense_tracker

---

## ⭐ Support

If you found this project useful, consider giving the repository a ⭐ on GitHub.

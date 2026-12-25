import { useState, useEffect } from "react";
import "./App.css";

function App() {

  // 1. Store expenses
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  // 2. Form values
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // 3. Category filter
  const [filter, setFilter] = useState("All");

  // 4. Save expenses in Local Storage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // 5. Add expense
  const addExpense = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter valid expense details");
      return;
    }

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      category: category,
      date: date
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().split("T")[0]);
  };

  // 6. Delete expense
  const deleteExpense = (id) => {
    const updatedExpenses = expenses.filter(
      (expense) => expense.id !== id
    );

    setExpenses(updatedExpenses);
  };

  // 7. Calculate total expense
  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // 8. Filter expenses
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter(
          (expense) => expense.category === filter
        );

  return (
    <div className="container">

      <header>
        <h1>Expense Tracker</h1>
        <p>Manage your daily expenses easily</p>
      </header>

      {/* Total Expense */}
      <section className="summary">
        <h3>Total Expenses</h3>
        <h1>₹{totalExpense.toFixed(2)}</h1>
        <p>Track your spending</p>
      </section>

      <div className="main-content">

        {/* Add Expense Form */}
        <section className="form-card">

          <h2>Add Expense</h2>

          <form onSubmit={addExpense}>

            <label>Expense Title</label>
            <input
              type="text"
              placeholder="Enter expense title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />

            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <button type="submit">Add Expense</button>

          </form>

        </section>

        {/* Expense List */}
        <section className="list-card">

          <h2>Recent Transactions</h2>

          {/* Category Filter */}
          <div className="filter-section">

            <label>Filter:</label>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Other">Other</option>
            </select>

          </div>

          {/* Display Expenses */}
          {filteredExpenses.length === 0 ? (

            <p className="empty">
              No expenses found.
            </p>

          ) : (

            filteredExpenses.map((expense) => (

              <div className="expense-item" key={expense.id}>

                <div>
                  <h3>{expense.title}</h3>
                  <p>
                    {expense.category} | {expense.date}
                  </p>
                </div>

                <div className="expense-action">
                  <strong>₹{expense.amount.toFixed(2)}</strong>

                  <button
                    className="delete-btn"
                    onClick={() => deleteExpense(expense.id)}
                  >
                    Delete
                  </button>
                </div>

              </div>

            ))

          )}

        </section>

      </div>

    </div>
  );
}

export default App;
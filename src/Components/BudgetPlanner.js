import React, { useState, useEffect } from "react";

function BudgetPlanner() {
    const [items, setItems] = useState([]);
    const [text, setText] = useState("");
    const [money, setMoney] = useState("");
    const [category, setCategory] = useState("expense");

    useEffect(() => {
        const data = localStorage.getItem("budget");
        if (data) {
            setItems(JSON.parse(data));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("budget", JSON.stringify(items));
    }, [items]);

    const addItem = () => {
        if (text === "" || money === "") {
            alert("Fill all fields");
            return;
        }

        const newItem = {
            id: Date.now(),
            text,
            money: Number(money),
            category,
        };

        setItems([...items, newItem]);
        setText("");
        setMoney("");
    };

    const deleteItem = (id) => {
        const newList = items.filter((item) => item.id !== id);
        setItems(newList);
    };

    let income = 0;
    let expense = 0;

    items.forEach((item) => {
        if (item.category === "income") {
            income = income + item.money;
        } else {
            expense = expense + item.money;
        }
    });

    const balance = income - expense;

    return (
        <div className="container">
            <h2>Budget Planner</h2>
            <div className="flex-con">
                <p className="box">Income: ₹{income}</p>
                <p className="box">Expense: ₹{expense}</p>
            </div>
            <p className="bal">Balance: ₹{balance}</p>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="select">
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>
            <input type="text" placeholder="Enter title" value={text} onChange={(e) => setText(e.target.value)} />
            <input type="number" placeholder="Enter amount" value={money} onChange={(e) => setMoney(e.target.value)} />
            <button onClick={addItem} className="add">Add</button>

            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        {item.text} - ₹{item.money} ({item.category})
                        <button onClick={() => deleteItem(item.id)}>❌</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BudgetPlanner;

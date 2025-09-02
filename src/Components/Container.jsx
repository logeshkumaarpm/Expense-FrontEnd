import { useEffect, useState } from "react";
import History from "./History";
import ExpenseForm from "./ExpenseForm";
import { toast } from "react-toastify";
import BalanceContainer from "./BalanceContainer";
const INITIAL_EXPENSE = [
    {
        id: 1,
        title: "Salary",
        amount: 1000,
    },
    {
        id: 2,
        title: "Rent",
        amount: -200,
    }
]

const Container = () => {
    const [transaction, setTransactions] = useState(INITIAL_EXPENSE)
    const [editItem, setEditItem] = useState(null)
    console.log(editItem)
    const addExpense = async (title, amount) => {
        await fetch("https://expense-backend-blw3.onrender.com/insert",
            {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ title, amount })
            }

        )
        getAllExpense()
    }
    useEffect(() => {
        getAllExpense();
    }, [])
    const getAllExpense = async () => {
        const response = await fetch("https://expense-backend-blw3.onrender.com/getExpenses");
        const data = await response.json()
        setTransactions(data);

    }
    const DeleteExpense = async (id) => {
    await fetch("https://expense-backend-blw3.onrender.com/deleteExpenses", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })  // wrap id inside an object
    });
    getAllExpense();
};


    const editExpense = (item) => {
        setEditItem(item)
    }
    return (
        <div className="container">
            <h2>Expense Tracker</h2>
            <BalanceContainer transaction={transaction} />
            <History transaction={transaction} DeleteExpense={DeleteExpense} editExpense={editExpense} />
            <ExpenseForm addExpense={addExpense} editItem={editItem} />
        </div>
    )
};
export default Container;
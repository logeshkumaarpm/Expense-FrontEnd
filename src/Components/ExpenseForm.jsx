import { useEffect, useState } from "react";

const ExpenseForm = (props) => {
    const { addExpense ,editItem} = props
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    useEffect(()=>{
        setTitle(editItem?.title || "")
        setAmount(editItem?.amount || "")
    },[editItem])
    const handleTitleChange = (e) => {
        setTitle(e.target.value);
    }
    const handleAmountChange = (e) => {
        setAmount(e.target.value);
    }
    const handlesubmit = (e) => {
        e.preventDefault();
        addExpense(title, amount);
        console.log(title, amount)
    }

    return (
        <>
            <div className="expense-form">
                <h4>Add Transaction</h4>
                <form onSubmit={handlesubmit}>
                    <div>
                        <label htmlFor="title">Title </label>
                        <input type="text" id="title" placeholder="Enter Title" value={title} onChange={handleTitleChange} />
                    </div>
                    <div>
                        <label htmlFor="amount">Amount</label>
                        <input type="number" id="amount" name="amount" placeholder="Enter Amount.." value={amount} onChange={handleAmountChange} />
                    </div>
                    <button type="submit">Add Transaction</button>
                </form>
            </div>
        </>
    )
}

export default ExpenseForm;
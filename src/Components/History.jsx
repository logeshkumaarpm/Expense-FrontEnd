import ExpenseItem from "./ExpenseItem";

const History = (props) => {
    const { transaction ,DeleteExpense ,editExpense} = props;
    console.log(transaction);
    return (
        <div className="history">
            <h4>History</h4>
            {transaction.map((item) => {
                return <ExpenseItem key={item.id}item={item} DeleteExpense={DeleteExpense}  editExpense={editExpense}/>
            })}
        </div>
    )
};
export default History;
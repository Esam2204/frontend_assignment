import { useState } from "react"; //import useState so we can remeber and update values 
import Expenses from "./components/expenses/Expenses"; //import from Expenses file
import NewExpenses from "./components/newExpenses/NewExpenses"; //import from NewExpenses files


const DUMMYEXPENSES = [ //example values
  {id: "el1", title: "Utilities", price: 200, date: new Date(2025, 5, 20)},
  {id: "el2", title: "Toilet paper", price: 2, date: new Date(2026, 2, 12)},
  {id: "el3", title: "Online course", price: 50, date: new Date(2024, 3, 15)},
  {id: "el4", title: "Kindergarden", price: 300, date: new Date(2026, 5, 11)},
]

function App() { //the main function
  const [expenses, setExpenses] = useState(DUMMYEXPENSES); //initialize the expenses with dummyexpensesvalues and setExpenses so we could updete

  const addExpense = (expense) => { //a new variable so we could add new values
      setExpenses([...expenses, expense ]) //use spreadopperator to copy from expenses and app another expense which is argument of AddExpense function
      
  }


  return (//what the App function will return 
    //render newExpenses and pass addExpense down so new submission can get to app
    //render Expenses so it can be filtered
    <div>
      <NewExpenses onAdd={addExpense}/>
      <Expenses expenses={expenses}/>
    </div>
  );
}

//
//ExpenseItem({title: "Utilities", price: 200, date:{}})
export default App; //use export so other files can import 

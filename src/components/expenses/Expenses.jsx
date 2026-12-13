import React, { useState } from 'react' //import useState, to let components remember and update their values
import ExpenseItem from './ExpenseItem' //we import expenseItem from other file
import "./Expenses.css" //we import css file
import Card from '../ui/Card' //import a card that let us wrapp components
import ExpensesFilter from './ExpensesFilter' //import from ExpenseFilter file


const Expenses = (props) => { //creating const component, that can get data from parent component props,  with arrow function

    const [selectedYear, setSelectedYear] = useState("2026") //create a variable with default value of 2026 and a function setSelectedYear, which is updater

        const selectYearHandler = (year) => { //callback function that updates a year argument 
           setSelectedYear(year)
    }


    const filteredExpenses = props.expenses.filter(el => { // it filter function, that takes all element from expenses and extract year and convert it to string
        return el.date.getFullYear().toString() === selectedYear
    })

    let expenseContent = <p style={{color: "red", textAlign: "center"}}>No expense found</p> //a variable expenseContent with default style. it declares text on the center

    if (selectedYear === "all") { //check if user selecter "all", if true then it overwrite id, price, title and date into components
        expenseContent = props.expenses.map(el => <ExpenseItem 
            key={el.id} price={el.price} title={el.title} date={el.date} />)
    }

    if (filteredExpenses.length > 0) { //check if new filtered expenses has atleast one item with length>0, if true then it overwrites expenseContent, putting all element in map to render only mathcing components
        expenseContent = filteredExpenses.map(el => <ExpenseItem 
            key={el.id} price={el.price} title={el.title} date={el.date} />)
    }



    return ( //return function of the Expenses const
        //create card with className. Render expensesFilter , that can pass down selectedYear and selectedYearHandler functions so the child class can communicate 
        <Card className='expenses'>
            <ExpensesFilter selectedYear={selectedYear} onSelect={selectYearHandler}/>
            {expenseContent}
            {/* {filteredExpenses.map(el => <ExpenseItem 
            key={el.id} price={el.price} title={el.title} date={el.date} />)}
            {selectedYear === 'all' && props.expenses.map(el => <ExpenseItem 
            key={el.id} price={el.price} title={el.title} date={el.date} />)}

            {filteredExpenses.length === 0 && selectedYear !== "all" && <p style={{color: "red", textAlign: "center"}}>No expense found</p>} */}
        </Card>
    )
}

export default Expenses //use export so other files can import 

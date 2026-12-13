import React from 'react' //import react from react library, so the code would work
import './ExpenseDate.css' //we connect to another file with css, so they are linked

const ExpenseDate = (props) => { //we are creating component that can use props from parent component with and arrow function
    const expenseDate = props.date //create a local const of date object
    const year = expenseDate.getFullYear() //use a built in method .getFullYear
    const month = expenseDate.toLocaleString("en-US", { month: "long" }) //we change a month from digits to local name in english language
    const day = expenseDate.toLocaleString("en-US", { day: "2-digit" }) //we change a digit of the day to string 
    return ( //what the arrow function will return when we call it
        //since i cant comment inside div, i will write here. We create div container with different className so we could redact frontend in css file. We write 3 divs, day,month and year
        <div className='expense-date'> 
            <div className='expense-date__day'>{day}</div>
            <div className='expense-date__month'>{month}</div>
            <div className='expesne-date__year'>{year}</div>
        </div>
    )
}

export default ExpenseDate //we export so the other files in the project could import this file

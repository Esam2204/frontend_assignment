import { useState } from 'react'; //we import useState, which let components remember and update their values
import ExpenseDate from './ExpenseDate'; //we import from other file ExpenseDate, where we used export method
import './ExpenseItem.css' //we import css file

const ExpenseItem = props => { //we create a const ExpenseItem, which can accept props from parent comonent with arrow function 
    const [hideDate, setHideDate] = useState(true) //create a variable with default value of true
    const expenseTitle = props.title //get title from props
    const expensePrice = props.price //get price from props
    

    // const hideDateHandler = () => {
    //     setHideDate((prevState) => !prevState )
    // }


    
  return (//what the arrow function will return when we call it
    //it creates a div container with className. If useState is true, it render props.date, if false nothing would happen. 
    <div className='expense-item'>
        {hideDate && <ExpenseDate date = {props.date} />}
      <h2 className='expense-item__description'>{expenseTitle}</h2>
      <div className='expense-item__price'>{expensePrice}$</div>
      {/* <button onClick={hideDateHandler}> {hideDate ? "Hide date" : 'show date'}</button> */}
      
    </div>
  )
}

// div = document.createElement("div")
//div.onclick = callFn
// div.classname = "expense-item"
//div.key=1212121212112
export default ExpenseItem //use export so other files can import 

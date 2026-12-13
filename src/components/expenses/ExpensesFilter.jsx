import React from 'react' //import react
import './ExpenseFilter.css' //link to css file

const ExpensesFilter = (props) => { //creating const component with props as parent. With an arrow function 



const selectChangeHandler = (e) => { //defining selectChangeHandler with and arrow function
        props.onSelect(e.target.value); //get a value that user selected  and calls the function down from parent component to update year 
        // sending option value from child component to its parent using lifting up
    
}



    return ( //what the arrow function will return
        //create divs, where user could  choose the year. when user Select, activate a selectChangeHandler function
        <div className='expenses-filter'>
            <div className='expenses-filter__control'>
                <label>Select by year</label>
                <select value={props.selectedYear} onChange={selectChangeHandler}>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                    <option value="all">All</option>
                </select>
            </div>
        </div>
    )
}

export default ExpensesFilter //export, so we could import from other files

import React from 'react' //import react
import ExpensesForm from './ExpensesForm' //import from ExpensesForm
import "./NewExpenses.css" //link to css files

const NewExpenses = (props) => { //create a const component that use data from props. with an arrow function

  const onSaveExpense = (newExpense) => { //a component, receieving from newExpense 
      props.onAdd({...newExpense, id:Math.random().toString()}) // use spread operator to copy properties from newExpense, getting new random id so they wont repeat and convert it to string. props.onAdd passes object up to parent
      
  }


  return (//what the function will return
    //create div with expenseForm, that passes onSaveExpense down so the form call the right function when needed
    <div className='new-expense'>
      <ExpensesForm onSave={onSaveExpense}/>
    </div>
  )
}

export default NewExpenses //export, so we could import from other files



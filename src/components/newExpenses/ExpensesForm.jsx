import React, {useState} from "react" //import useState so components can remember and update values
import "./ExpensesForm.css" //link to css file

const ExpensesForm = (props) => { //create a const with props as a parent. With an arrow function

const [title, setTitle] = useState(""); //initialase a variable with an empty value
const [amount, setAmount] = useState("")//initialase a variable with an empty value
const [date, setDate] = useState("")//initialase a variable with an empty value

const titleChangeHandler = (e) => {//a function that run everytime the user types in title input, that update the title
    setTitle(e.target.value);
    
}
const amountChangeHandler = (e) => {//a function that run everytime when price changes, updating the Amount
    setAmount(e.target.value);
    
}
const dateChangeHandler = (e) => {//a function that run everytime when the user pick date, changing the date state 
    
    setDate(e.target.value);
    
}



const submitHandler = (e) => { //create a const that trigger function everytime when form is submitted
    e.preventDefault() //prevent browser to reload page everytime the form is submitted
    if (title.trim() === "" || amount === "" || date === "" ) { //check if title is empty, if true then alert user to type something
        alert("Please type something")
        return
    }
    props.onSave({//calls from props and passes new values 
        title: title, //the text stored in title
        date: new Date(date), // new Date(2022, 05, 11) //convert date to javascrippt "date" object
        price: amount//the digits stored in price 
    })


    setTitle("") //clears title
    setAmount("")//clears amount
    setDate("")//clears date

    console.log(title);//log to browser console title
    console.log(amount);//log to browser console amount
    console.log(date);//log to browser console date
    
    
    
}


  return (//what the function will return when calles
    //create form with onSubmit function, that create a title lavel with input, orice, date and button. All with className to redact in css file
      <form onSubmit={submitHandler}>
            <div className='new-expense__controls'>
                <div className='new-expense__control'>
                    <label htmlFor="">Title</label>
                    <input value={title}  type="text" onChange={titleChangeHandler} />
                </div>
                 <div className='new-expense__control'>
                    <label htmlFor="">Price</label>
                    <input value={amount} type="number" onChange={amountChangeHandler} />
                </div>
                 <div className='new-expense__control'>
                    <label htmlFor="">Date</label>
                    <input value={date} type="date" onChange={dateChangeHandler} />
                </div>
                <div className='new-expense__actions '>
                    <button>Add expense</button>
                </div>
            </div>
      </form>
  )
}

export default ExpensesForm //export, so we could import from other files

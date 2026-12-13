import React from 'react' //import react
import './Card.css' //link to css file

const Card = (props) => { //creating reusable component that receiving props .
    console.log(props); //log props to browser console
    
  return <div className={`${props.className} card`}>{props.children}</div> //returning  a div that combine any class with the base card.css. also render whaterver jsx component nested between opening and closing card tags
  
}

export default Card //use export so other files can import 

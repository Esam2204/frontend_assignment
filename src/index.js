import React from 'react'; //import react
import ReactDOM from 'react-dom/client'; //import reactDOM that can render  react components
import './index.css'; //link to css file
import App from './App'; //import from app file

const root = ReactDOM.createRoot(document.getElementById('root')); //creates a root container  to connect html and react 
root.render( //calls on that root to mount on webpage
  
    <App />

);



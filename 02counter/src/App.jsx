import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15)
 // let counter = 15;
  const addValue = () => {
    //counter = counter + 1;
    if (counter >= 20) return
    setCounter(counter + 1)
    console.log("Clicked", counter)
  }
  
  const removeValue = () => {
    //counter = counter + 1;
    if (counter <= 0) return
    setCounter(counter - 1)
    console.log("Clicked", counter)
  }


  return (
    <>
    <h1>Something in the way</h1>
    <h2>Counter Value: {counter}</h2>

    <button
    onClick={addValue}
    >Add Value {counter}</button>
    <br />
    <button
    onClick={removeValue}
    >Remove Value {counter}</button>
    <p>Footer: {counter}</p>
    
    </>
  )
}

export default App

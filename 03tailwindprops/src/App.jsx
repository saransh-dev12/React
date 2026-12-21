import {useState} from 'react'
import './App.css'
import Card from './Card'


function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    username: "Saransh",
    age: 20
  }
  let newArr = [1,2,3];


  return (
    <div className="min-h-screen bg-[#242424] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">

        {/* Heading */}
        <div className="bg-green-400 rounded-xl p-4 text-center mb-6">
          <h1 className="text-4xl text-black">
            Tailwind Test
          </h1>
        </div>
            <Card username= "Something in the way" buttonText = "ClickMe"/>
            <Card username = "The Batman" buttonText = "Visit Me"/>
            
        {/* Card */}
       

      </div>
    </div>
  );
}

export default App;

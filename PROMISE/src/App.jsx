import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import HitButton from './hitbutton'
import Card from './card'

const url = " http://www.omdbapi.com/?s=avengers&apikey=8a38adc1";

function App() {
  let [count, setCount] = useState(0);
  function handleCLick(){
    setCount(prev =>{
      const next = prev + 1;
      return next <= 10 ? next : 0;
    });
  }

  return (
    <div className="container">      
      <HitButton count={count} handleCLick={handleCLick}/>

      <Card />
    </div>
  )
}

export default App

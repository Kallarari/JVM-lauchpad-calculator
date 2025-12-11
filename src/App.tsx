import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState("")

  const buttonValues = [
    "7", "8", "9", "+", 
    "4", "5", "6", "-", 
    "1", "2", "3", "/",  
    "C", "0", "=", "*"
  ]

  const calculate = (value: string) => {
    if(value === "C") {
      setDisplay("");
    } else if(value === "=") {
      try {
        setDisplay(String(eval(display)));
      } catch {
        setDisplay("Error");
      }
    } else {
      setDisplay(display + value);
    }
  }

  function isDisabled(value: string): boolean {
    if(display === "Error" && value != "C") {
      return true
    }

    if(display === "" && !isNumber(value)) {
      return true
    }

    return false
  }

  function isNumber(value: string) {
    return /^[0-9]+$/.test(value);
  }

  function bgBtnNumber(value: string) {
    return isNumber(value) ? 'bg-btn-number' : '';
  }

  return (
    <div className="calculator">
      <input type="text" className="display" value={display} />
      <div className="buttons">
        {buttonValues.map((btn, index)=> (
          <button 
            key={index} 
            onClick={()=> calculate(btn)} 
            className={bgBtnNumber(btn)}
            disabled={isDisabled(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  )
}

export default App

import { useState } from "react";
import "./App.css";

function App(){
  const [display, setDisplay] = useState("0");

  function pressButton(value: string){
    switch(value){

      case "C":
        setDisplay("0");
        break;

      case "=":
        try {
          const result = window.eval(display);
          setDisplay(String(result));
        }catch {
          setDisplay("Erro");
        }
        break;
        case "+":
        case "-":
        case "*":
        case "/":
          { const lastChar = display[display.length - 1];
          if ("+-*/".includes(lastChar)) return;

          setDisplay(display + value);
          break; }

          default:
            if (display === "0"){
              setDisplay(value);
            }else {
              setDisplay(display + value);
            }
    }
  }
  return (
    <div className="calculadora">
      <div className="display">{display}</div>

      <div className="teclado">
        {"789/456*123-0.=+" .split("").map((char) => (
          <button key={char} onClick={() => pressButton(char)}>
            {char}
          </button>
        ))}

        <button onClick={() => pressButton("C")} className="clear">C</button>
      </div>
    </div>
  );
}
export default App;
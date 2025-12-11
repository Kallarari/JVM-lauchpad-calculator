import { useState } from "react";
import "./App.css";

export default function App() {
  const [value, setValue] = useState("");

  function add(v: string) {
    setValue(prev => prev + v);
  }

  function clearDisplay() {
    setValue("");
  }

  function backspace() {
    setValue(prev => prev.slice(0, -1));
  }

  function calculate() {
    try {
      const result = eval(value.replace(",", "."));
      setValue(String(result));
    } catch {
      setValue("Erro");
    }
  }

  return (
    <div className="container">
      <input className="display" value={value || "0"} disabled />

      <div className="keyboard">
        <button className="btn secondary clear" onClick={clearDisplay}>Limpar</button>
        <button className="btn secondary" onClick={backspace}>⌫</button>
        <button className="btn operator" onClick={() => add("/")}>÷</button>

        <button className="btn" onClick={() => add("7")}>7</button>
        <button className="btn" onClick={() => add("8")}>8</button>
        <button className="btn" onClick={() => add("9")}>9</button>
        <button className="btn operator" onClick={() => add("*")}>×</button>

        <button className="btn" onClick={() => add("4")}>4</button>
        <button className="btn" onClick={() => add("5")}>5</button>
        <button className="btn" onClick={() => add("6")}>6</button>
        <button className="btn operator" onClick={() => add("-")}>-</button>

        <button className="btn" onClick={() => add("1")}>1</button>
        <button className="btn" onClick={() => add("2")}>2</button>
        <button className="btn" onClick={() => add("3")}>3</button>
        <button className="btn operator" onClick={() => add("+")}>+</button>

        <button className="btn zero" onClick={() => add("0")}>0</button>
        <button className="btn" onClick={() => add(".")}>.</button>
        <button className="btn operator" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

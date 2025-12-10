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

  function calculate() {
    try {
      setValue(String(eval(value)));
    } catch {
      setValue("Erro");
    }
  }

  return (
    <div className="container">
      <h1 className="title">Calculadora Simples</h1>

      <div className="calculator">
        <input className="display" value={value} disabled />

        <div className="keyboard">
          <button className="btn purple" onClick={clearDisplay}>AC</button>
          <button className="btn purple" onClick={() => add("-(1)")}>+/-</button>
          <button className="btn purple" onClick={() => add("%")}>%</button>
          <button className="btn blue" onClick={() => add("/")}>÷</button>

          <button className="btn dark" onClick={() => add("7")}>7</button>
          <button className="btn dark" onClick={() => add("8")}>8</button>
          <button className="btn dark" onClick={() => add("9")}>9</button>
          <button className="btn blue" onClick={() => add("*")}>×</button>

          <button className="btn dark" onClick={() => add("4")}>4</button>
          <button className="btn dark" onClick={() => add("5")}>5</button>
          <button className="btn dark" onClick={() => add("6")}>6</button>
          <button className="btn blue" onClick={() => add("-")}>−</button>

          <button className="btn dark" onClick={() => add("1")}>1</button>
          <button className="btn dark" onClick={() => add("2")}>2</button>
          <button className="btn dark" onClick={() => add("3")}>3</button>
          <button className="btn blue" onClick={() => add("+")}>+</button>

          <button className="btn dark icon">🧮</button>
          <button className="btn dark" onClick={() => add("0")}>0</button>
          <button className="btn dark" onClick={() => add(",")}>,</button>
          <button className="btn blue" onClick={calculate}>=</button>
        </div>
      </div>
    </div>
  );
}

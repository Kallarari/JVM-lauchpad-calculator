import { useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState<string>("");
  const [reset, setReset] = useState<boolean>(false);

  function pre(i: string): void {
    if (reset) {
      setCount(i.toString());
      setReset(false);
      return;
    }
    if (count.length >= 10) return;
    setCount((prev) => prev + i.toString());
  }

  function clear() {
    setCount("");
  }


  function percent() {
    setCount((prev) => {
      const num = Number(prev);
      const result = (num / 100).toString();
      return result.slice(0, 8);
    });
    setReset(true);
  }

    //Não consegui resolver essa porra ==quando clica o numero fica enorme
  //e acaba crescendo a calculadora
  
  function sqrt() {
    setCount((prev) => {
      const num = Number(prev);
      const result = Math.sqrt(num).toString();
      return result.slice(0.8);
    });
    setReset(true);
  }
  function addOperator(op: string) {
    setReset(false);
    setCount((prev) => {
      if (prev === "") return prev;
      const lastChar = prev.slice(-1);
      if ("+-*/.".includes(lastChar)) {
        return prev.slice(0, -1) + op;
      }
      return prev + op;
    });
  }
  function calculate() {
    try {
      const result = eval(count);
      setCount(result.toString());
      setReset(true);
    } catch {
      setCount("Erro");
    }
  }

  return (
    <>
      <div className="card">
        <div className="painel">{count || 0}</div>
        <div className="grid-container">
          <button
            type="button"
            className="button button-C"
            onClick={() => clear()}
          >
            C
          </button>
          <button type="button" className="button " onClick={percent}>
            %
          </button>
          <button type="button" className="button " onClick={sqrt}>
            √
          </button>
          <button
            type="button"
            className="button color-op"
            onClick={() => addOperator("/")}
          >
            ÷
          </button>
          <button type="button" className="button" onClick={() => pre("1")}>
            1
          </button>
          <button type="button" className="button" onClick={() => pre("2")}>
            2
          </button>
          <button type="button" className="button" onClick={() => pre("3")}>
            3
          </button>
          <button
            type="button"
            className="button color-op"
            onClick={() => addOperator("*")}
          >
            ×
          </button>
          <button type="button" className="button" onClick={() => pre("4")}>
            4
          </button>
          <button type="button" className="button" onClick={() => pre("5")}>
            5
          </button>
          <button type="button" className="button" onClick={() => pre("6")}>
            6
          </button>
          <button
            type="button"
            className="button color-op"
            onClick={() => addOperator("-")}
          >
            -
          </button>
          <button type="button" className="button" onClick={() => pre("7")}>
            7
          </button>
          <button type="button" className="button" onClick={() => pre("8")}>
            8
          </button>
          <button type="button" className="button" onClick={() => pre("9")}>
            9
          </button>
          <button
            type="button"
            className="button color-op"
            onClick={() => addOperator("+")}
          >
            +
          </button>
          <button type="button" className="button">
            😎
          </button>
          <button
            type="button"
            className="button color-op-zero"
            onClick={() => pre("0")}
          >
            0
          </button>
          <button
            type="button"
            className="button"
            onClick={() => addOperator(".")}
          >
            .
          </button>
          <button
            type="button"
            className="button color-op-equals"
            onClick={calculate}
          >
            =
          </button>
        </div>
      </div>
    </>
  );
}

export default App;

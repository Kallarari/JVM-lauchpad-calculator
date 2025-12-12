import { useState } from "react";
import "./App.css";

function App() {
  const [acumulator, setAcumulator] = useState("");

  function evaluate() {
    setAcumulator(eval(acumulator));
  }

  return (
    <div className="mainContainer">
      <h1>Calculadora</h1>
      <div className="visor">Resultado: {acumulator}</div>
      <div className="keyboard">
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "7");
          }}
        >
          7
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "8");
          }}
        >
          8
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "9");
          }}
        >
          9
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "*");
          }}
        >
          x
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "4");
          }}
        >
          4
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "5");
          }}
        >
          5
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "6");
          }}
        >
          6
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "-");
          }}
        >
          -
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "1");
          }}
        >
          1
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "2");
          }}
        >
          2
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "3");
          }}
        >
          3
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "+");
          }}
        >
          +
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator("");
          }}
        >
          C
        </div>
        <div
          className="keys"
          onClick={() => {
            setAcumulator(acumulator + "0");
          }}
        >
          0
        </div>
        <div className="keys" onClick={() => setAcumulator(acumulator + "/")}>
          /
        </div>
        <div className="keys" onClick={evaluate}>
          =
        </div>
      </div>
    </div>
  );
}

export default App;

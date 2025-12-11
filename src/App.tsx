import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import "./App.css";

export default function App() {
  const [expression, setExpression] = useState<string>("");
  const [result, setResult] = useState<string>("0");

  const handleInput = (value: string) => {
    if (value === "C") {
      setExpression("");
      setResult("0");
      return;
    }

    if (value === "=") {
      try {
        const evalResult = eval(expression);
        setResult(String(evalResult));
      } catch {
        setResult("Erro");
      }
      return;
    }

    setExpression((prev) => prev + value);
  };

  return (
    <div className="calculator">
      <Display expression={expression} result={result} />
      <Keypad onClick={handleInput} />
    </div>
  );
}

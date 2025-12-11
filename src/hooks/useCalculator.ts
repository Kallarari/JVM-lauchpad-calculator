import { useState } from "react";

type Operator = "+" | "-" | "*" | "/";

export function useCalculator() {
  const [current, setCurrent] = useState("0");
  const [previous, setPrevious] = useState<string | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);

  const inputDigit = (value: string) => {
    setCurrent((prev) => (prev === "0" ? value : prev + value));
  };

  const inputOperator = (op: Operator) => {
    setPrevious(current);
    setCurrent("0");
    setOperator(op);
  };

  const clear = () => {
    setCurrent("0");
    setPrevious(null);
    setOperator(null);
  };

  const calculate = () => {
    if (!previous || !operator) return;

    const a = parseFloat(previous);
    const b = parseFloat(current);

    let result = 0;

    switch (operator) {
      case "+":
        result = a + b;
        break;
      case "-":
        result = a - b;
        break;
      case "*":
        result = a * b;
        break;
      case "/":
        result = b === 0 ? 0 : a / b;
        break;
    }

    setCurrent(result.toString());
    setPrevious(null);
    setOperator(null);
  };

  return {
    current,
    inputDigit,
    inputOperator,
    clear,
    calculate,
  };
}

// src/hooks/useCalculator.ts

import { useState } from "react";
import { INITIAL_RESULT, ERROR_MESSAGE, NON_DIGIT_INPUTS } from "../constants";

export function useCalculator() {
  const [expression, setExpression] = useState<string>("");
  const [result, setResult] = useState<string>(INITIAL_RESULT);
  const calculateExpression = (expr: string): void => {
    if (!expr) {
      setResult(INITIAL_RESULT);
      return;
    }
    try {
      // eslint-disable-next-line no-eval
      const calculatedResult = eval(expr);
      const finalResult = Number.isInteger(calculatedResult)
        ? String(calculatedResult)
        : calculatedResult.toFixed(8);

      setResult(finalResult);
      setExpression("");
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (e) {
      setResult(ERROR_MESSAGE);
      setExpression("");
    }
  };

  const handleInput = (value: string): void => {
    if (value === "C") {
      setExpression("");
      setResult(INITIAL_RESULT);
      return;
    }

    if (value === "=") {
      calculateExpression(expression);
      return;
    }

    const isErrorOrNewCalculation =
      result === ERROR_MESSAGE ||
      (result !== INITIAL_RESULT && expression === "");

    if (isErrorOrNewCalculation) {
      setExpression(value);
      setResult(INITIAL_RESULT);
      return;
    }

    const lastChar = expression.slice(-1);
    const isCurrentNonDigit = NON_DIGIT_INPUTS.includes(value);
    const isLastNonDigit = NON_DIGIT_INPUTS.includes(lastChar);

    if (isLastNonDigit && isCurrentNonDigit && !["(", ")"].includes(value)) {
      setExpression((prev) => prev.slice(0, -1) + value);
    } else {
      setExpression((prev) => prev + value);
    }
  };

  return {
    expression,
    result,
    handleInput,
  };
}

import { useState } from "react";
import { safeEval } from "../utils/safeEval";

export function useCalculator() {
    const [expression, setExpression] = useState("");
    const [result, setResult] = useState<number | null>(null);

    function handleAddValue(value: string) {
        {
            setExpression(prev => {
                if (!prev && "+*/".includes(value)) return prev;
                return prev + value;
            });
        }

    }


    function handleClear() {
        setExpression("");
        setResult(null);
    }
    function handleDeleteLast() {
        setExpression(prev => prev.slice(0, -1));
    }


    function handleCalculate() {
        if (!expression) return;

        const evalResult = safeEval(expression);

        if (Number.isNaN(evalResult)) {
            setResult(null);
            return;
        }

        setResult(evalResult);
        setExpression(String(evalResult));

    }

    return {
        expression,
        result,
        handleAddValue,
        handleClear,
        handleCalculate,
        handleDeleteLast,
    };
}


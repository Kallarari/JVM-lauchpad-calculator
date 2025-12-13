import { useState } from 'react';

export function useCalcLogic() {
  const [screenValue, setScreenValue] = useState('');

  function appendValue(value: string) {
    setScreenValue(prev => prev + value);
  }

  function resetCalc() {
    setScreenValue('');
  }

  function resolveExpression() {
    try {
      if (!screenValue) return;

      const output = eval(screenValue);
      setScreenValue(String(output));
    } catch {
      setScreenValue('Erro');
      setTimeout(() => setScreenValue(''), 1500);
    }
  }

  return {
    screenValue,
    appendValue,
    resetCalc,
    resolveExpression
  };
}

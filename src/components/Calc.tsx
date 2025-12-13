
import './CalcLayout.css';
import { useCalcLogic } from './useCalcLogic';

export default function Calc() {
  const {
    screenValue,
    appendValue,
    resetCalc,
    resolveExpression
  } = useCalcLogic();

  return (
    <div className="calc-wrapper">
      <div className="calc-screen">
        {screenValue || '0'}
      </div>

      <div className="calc-keys">
        <button className="calc-key calc-key--clear" onClick={resetCalc}>AC</button>
        <button className="calc-key" onClick={() => appendValue('.')}>.</button>
        <button className="calc-key calc-key--op" onClick={() => appendValue('/')}>÷</button>

        {['7','8','9'].map(n => (
          <button key={n} className="calc-key" onClick={() => appendValue(n)}>{n}</button>
        ))}
        <button className="calc-key calc-key--op" onClick={() => appendValue('*')}>×</button>

        {['4','5','6'].map(n => (
          <button key={n} className="calc-key" onClick={() => appendValue(n)}>{n}</button>
        ))}
        <button className="calc-key calc-key--op" onClick={() => appendValue('-')}>-</button>

        {['1','2','3'].map(n => (
          <button key={n} className="calc-key" onClick={() => appendValue(n)}>{n}</button>
        ))}
        <button className="calc-key calc-key--op" onClick={() => appendValue('+')}>+</button>

        <button className="calc-key" onClick={() => appendValue('0')}>0</button>
        <button className="calc-key" onClick={() => appendValue('00')}>00</button>
        <button className="calc-key calc-key--equals" onClick={resolveExpression}>=</button>
      </div>
    </div>
  );
}

import { useCalculator } from './hooks/useCalculator';
import './App.css';

function App() {
  const { display, inputNumber, inputDecimal, clear, performOperation, handleEquals } = useCalculator();

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="display">{display}</div>
        <div className="buttons">
          <button className="button button-clear" onClick={clear}>
            C
          </button>
          <button className="button button-operator" onClick={() => performOperation('/')}>
            ÷
          </button>
          <button className="button button-operator" onClick={() => performOperation('*')}>
            ×
          </button>
          <button className="button button-operator" onClick={() => performOperation('-')}>
            −
          </button>
          <button className="button button-number" onClick={() => inputNumber('7')}>
            7
          </button>
          <button className="button button-number" onClick={() => inputNumber('8')}>
            8
          </button>
          <button className="button button-number" onClick={() => inputNumber('9')}>
            9
          </button>
          <button className="button button-operator" onClick={() => performOperation('+')}>
            +
          </button>
          <button className="button button-number" onClick={() => inputNumber('4')}>
            4
          </button>
          <button className="button button-number" onClick={() => inputNumber('5')}>
            5
          </button>
          <button className="button button-number" onClick={() => inputNumber('6')}>
            6
          </button>
          <button className="button button-operator" onClick={() => performOperation('-')}>
            −
          </button>
          <button className="button button-number" onClick={() => inputNumber('1')}>
            1
          </button>
          <button className="button button-number" onClick={() => inputNumber('2')}>
            2
          </button>
          <button className="button button-number" onClick={() => inputNumber('3')}>
            3
          </button>
          <button className="button button-equals" onClick={handleEquals}>
            =
          </button>
          <button className="button button-number button-zero" onClick={() => inputNumber('0')}>
            0
          </button>
          <button className="button button-number" onClick={inputDecimal}>
            .
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

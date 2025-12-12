import { useState } from 'react';
import './App.css'; 

function App() {
  const [display, setDisplay] = useState('0');

const handleClick = (botaoClicado: string) => {
    
    if (botaoClicado === 'C') {
      setDisplay('0');
      return;
    }

    if (botaoClicado === '=') {
      try {
        const expressao = display.replace(/x/g, '*').replace(/%/g, '/100*');
        
        let resultado = eval(expressao); 

        if (isNaN(resultado) || !isFinite(resultado)) {
            setDisplay('Erro');
        } else {
            setDisplay(String(resultado));
        }

      } catch (error) {
        setDisplay('Erro');
      }
      return;
    }

    if (botaoClicado === 'x²') {
        try {
            const numAtual = parseFloat(display);
            if (!isNaN(numAtual)) {
                setDisplay(String(numAtual * numAtual));
            } else {
                setDisplay('Erro');
            }
        } catch {
            setDisplay('Erro');
        }
        return;
    }

    
    if (display === '0' || display === 'Erro') {
        setDisplay(botaoClicado);
    } else {
        setDisplay(display + botaoClicado);
    }
  };

  
  return (
    <div className="calculator-grid">
      
      <div className="output">
        <div className="current-operand">{display}</div>
      </div>

      
      <button onClick={() => handleClick('C')} className="operator-button bg-red">C</button>
      <button onClick={() => handleClick('±')} className="operator-button">±</button>
      <button onClick={() => handleClick('%')} className="operator-button">%</button>
      <button onClick={() => handleClick('/')} className="operator-button bg-orange">/</button>
      
      <button onClick={() => handleClick('7')}>7</button>
      <button onClick={() => handleClick('8')}>8</button>
      <button onClick={() => handleClick('9')}>9</button>
      <button onClick={() => handleClick('x')} className="operator-button bg-orange">x</button>
      
      <button onClick={() => handleClick('4')}>4</button>
      <button onClick={() => handleClick('5')}>5</button>
      <button onClick={() => handleClick('6')}>6</button>
      <button onClick={() => handleClick('-')} className="operator-button bg-orange">-</button>
      
      <button onClick={() => handleClick('1')}>1</button>
      <button onClick={() => handleClick('2')}>2</button>
      <button onClick={() => handleClick('3')}>3</button>
      <button onClick={() => handleClick('+')} className="operator-button bg-orange">+</button>
      
      <button onClick={() => handleClick('0')} className="span-two">0</button>
      <button onClick={() => handleClick('.')}>.</button>
      <button onClick={() => handleClick('x²')}>x²</button>
      <button onClick={() => handleClick('=')} className="span-two-vertical bg-blue">=</button>
    </div>
  );
}

export default App;
// src/App.tsx (Versão com EVAL)

import React, { useState } from 'react';
import './App.css'; 

// Lista de botões da calculadora (4 colunas x 4 linhas)
const buttons: string[] = [
  'C', 'x', '-', '+', 
  '7', '8', '9', '4',
  '5', '6', '1', '2',
  '3', '0', '.', '=',
];

const App: React.FC = () => {
  
 
  
  const [expressao, setExpressao] = useState<string>('0'); 
  
 
  const isOperator = (val: string): boolean => {
    return ['x', '-', '+', '='].includes(val);
  };
  
  // Função que executa o cálculo usando eval()
  const calcular = (): void => {
    try {
      // 1. Substitui 'x' por '*' para que o JavaScript/eval entenda
      const expressaoSegura = expressao.replace(/x/g, '*');
      
      
      const resultado: number = eval(expressaoSegura);
      
      // 3. Atualiza o display com o resultado
      setExpressao(resultado.toString());
      
      
    } catch (_e) {
      
      setExpressao('Erro');
    }
  };
    
  // -----------------------------------------------------------
  // 3. FUNÇÃO PRINCIPAL DE CLIQUE
  // -----------------------------------------------------------
  const handleButtonClick = (value: string): void => {
    
    //  LIMPAR (C)
    if (value === 'C') {
      setExpressao('0');
      return;
    }

    //  IGUAL (=)
    if (value === '=') {
      calcular();
      return;
    }

    //  NÚMEROS, PONTO e OPERADORES (+, -, x)
    
    // Se o display atual é '0' e o usuário digita um número, substitui o '0'.
    if (expressao === '0' && (value !== '.' && !isOperator(value))) {
        setExpressao(value);
        return;
    }

    // Se o último caractere da expressão for um operador e o novo valor também for, substitui o operador.
    const ultimoChar = expressao.slice(-1);
    if (isOperator(ultimoChar) && isOperator(value) && value !== '=') {
        // Remove o último caractere e adiciona o novo operador
        setExpressao(expressao.slice(0, -1) + value);
        return;
    }
    
    // Concatena o novo valor à expressão
    setExpressao(expressao + value);
  };

  // -----------------------------------------------------------
  // 4. ESTRUTURA VISUAL (JSX)
  // -----------------------------------------------------------
  return (
    <div className="calculator-container">
      
      {}
      <div className="display">{expressao}</div>
      
      {}
      <div className="teclado">
        {buttons.map((btn) => (
          <button 
            key={btn} 
            className={`button ${isOperator(btn) ? 'operator' : ''}`} 
            onClick={() => handleButtonClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
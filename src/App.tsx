// src/App.tsx

import { useCalculator } from "./hooks/useCalculator";
import { BUTTONS, OPERATORS } from "./constants";
import "./App.css";

// Componente para o Display
const CalculatorDisplay = ({
  expression,
  result,
}: {
  expression: string;
  result: string;
}) => (
  <div className="calculator-display">
    <div className="expression">{expression}</div>
    <div className="result">{result}</div>
  </div>
);

// Componente para o Teclado (Keyboard)
const CalculatorKeyboard = ({
  buttons,
  handleInput,
}: {
  buttons: string[];
  handleInput: (value: string) => void;
}) => (
  <div className="calculator-keyboard">
    {buttons.map((btn) => (
      <button
        key={btn}
        className={getButtonClasses(btn)}
        onClick={() => handleInput(btn)}>
        {btn}
      </button>
    ))}
  </div>
);

// Função auxiliar para determinar as classes de estilo
const getButtonClasses = (btn: string): string => {
  // Operadores e o botão de igual
  const isOperator = OPERATORS.includes(btn) || btn === "=";
  // Botões secundários (Clear e parênteses)
  const isSecondary = ["C", "(", ")", "+/-", "%"].includes(btn);

  // Adiciona a classe 'clear' especificamente ao 'C' para customização extra (se houver)
  const isClear = btn === "C";

  // Combina as classes
  let classes = "";
  if (isOperator) classes += "operator";
  if (isSecondary) classes += " secondary";
  if (isClear) classes += " clear";

  return classes.trim();
};

function App() {
  // Uso do Hook Customizado para obter a lógica de estado
  const { expression, result, handleInput } = useCalculator();

  return (
    <div className="calculator-container">
      <h1>Calculadora React</h1>
      <CalculatorDisplay expression={expression} result={result} />
      <CalculatorKeyboard buttons={BUTTONS} handleInput={handleInput} />
    </div>
  );
}

export default App;

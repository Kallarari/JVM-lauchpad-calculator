import { useCalculator } from "../../Hooks/useCalculator";
import Keyboard from "../../Components/Keyboard";
import Display from "../../Components/Display";
import "./styles.css"


export default function Calculator() {
  const {
    expression,
    result,
    handleAddValue,
    handleClear,
    handleCalculate,
    handleDeleteLast
  } = useCalculator();

  return (
    <div className="calculator">
      <h1>Calculadora</h1>

      <Display expression={expression} result={result} />


      <Keyboard
        onAddValue={handleAddValue}
        onCalculate={handleCalculate}
        onClear={handleClear}
        onDeleteLast={handleDeleteLast}
      />
    </div>
  );
}

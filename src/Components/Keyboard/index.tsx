import Button from "../Button";

interface KeyboardProps {
  onAddValue: (value: string) => void;
  onCalculate: () => void;
  onClear: () => void;
  onDeleteLast : () => void;
}

export default function Keyboard({
  onAddValue,
  onCalculate,
  onClear,
  onDeleteLast
}: KeyboardProps) {
  const buttons = [ "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".",  "+"];

  return (
    <div className="keyboard">
      {buttons.map((value) => (
        <Button
          key={value}
          label={value}
          onClick={() => {onAddValue(value);}}
        />
      ))}

      <Button label="=" onClick={onCalculate} />
      <Button label="C" onClick={onClear} />
      <Button label="⌫" onClick={onDeleteLast} />

    </div>
  );
}

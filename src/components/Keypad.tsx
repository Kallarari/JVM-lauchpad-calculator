type Props = {
  onClick: (value: string) => void;
};

export default function Keypad({ onClick }: Props) {
  const keys = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
    "C",
  ];

  return (
    <div className="keypad">
      {keys.map((key) => (
        <button key={key} className="key" onClick={() => onClick(key)}>
          {key}
        </button>
      ))}
    </div>
  );
}

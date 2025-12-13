interface DisplayProps {
    expression: string;
    result: number | null;

}

export default function Display ({expression, result }: DisplayProps) {

    return (
        <div className="display">
      <div className="display-expression">{expression || "0"}</div>
      <div className="display-result">{result !== null ? result : ""}</div>
    </div>
  );
    
}
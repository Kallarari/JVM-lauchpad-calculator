import styles from './Keypad.module.css'
import Button from '../Button'

// componente responsavel pelo teclado da calculadora
function Keypad({ onInput, onClear, onEqual, onPercentage, onDelete }) {
  return (
    <div className={styles.keypad}>
        <Button label="AC" onClick={onClear} />
        <Button label="DEL" onClick={onDelete} />
        <Button label="%" onClick={onPercentage} />
        <Button label="/" onClick={() => onInput('/')} />

        <Button label="7" onClick={() => onInput('7')} />
        <Button label="8" onClick={() => onInput('8')} />
        <Button label="9" onClick={() => onInput('9')} />
        <Button label="*" onClick={() => onInput('*')} />

        <Button label="4" onClick={() => onInput('4')} />
        <Button label="5" onClick={() => onInput('5')} />
        <Button label="6" onClick={() => onInput('6')} />
        <Button label="-" onClick={() => onInput('-')} />

        <Button label="1" onClick={() => onInput('1')} />
        <Button label="2" onClick={() => onInput('2')} />
        <Button label="3" onClick={() => onInput('3')} />
        <Button label="+" onClick={() => onInput('+')} />

        <Button label="0" onClick={() => onInput('0')} />
        <Button label="." onClick={() => onInput('.')} />
        <Button label="=" onClick={onEqual} />

    </div>
  )
}

export default Keypad

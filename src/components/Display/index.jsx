import styles from './Display.module.css'

function Display({ result, expression }) {
  return (
    <div className={styles.display}>
      <div className={styles.expression}>{expression}</div>
      <div className={styles.result}>{result}</div>
    </div>
  )
}

export default Display

import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState<string>('0')
  const [lastOperator, setLastOperator] = useState<string>('')

  const content = [
    7, 8, 9, '/',
    4, 5, 6, '*',
    1, 2, 3, '-',
    '(+/-)',0, '.', '+',
    '=', 'C'
  ]

  const handleClick = (item: number | string) => {
    if (lastOperator === '=' && typeof item === 'number') {
      setDisplay(item.toString());
      setLastOperator(item.toString());
      return;
    }

    if (item === '=') {
      setDisplay(eval(display).toString());
    } else if (item === 'C') {
      setDisplay('0');
    } else if (item === '(+/-)') {
      setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
    } else {
      display === '0' ? setDisplay(item.toString()) : setDisplay(display + item);
    }

    setLastOperator(item.toString());
  }

  return (
    <>
      <div id='display'>{ display }</div>
      <div className='container'>
        {content.map((item) => (
          <div key={item} className='item' onClick={() => handleClick(item)}>{item}</div>
        ))}
      </div>
    </>
  );
}

export default App;



import { useState } from 'react';
import './app.css';

function app() {
  const [acumulator, setAcumulador] = useState('');


  function evaluate() { 
    if (!acumulator)  return;
    try {
      const result = eval(acumulator);
      setAcumulador(String(result));
    } catch (error) {
      setAcumulador('Erro');
    }
  }
  
  function handleClear() {
    setAcumulador('');
  }

  function handleBackspace() {
    setAcumulador(prev => prev.slice(0, -1));
  }

  function handlePercent() {
    const match = acumulator.match(/(\d+(\.\d+)?)$/);
    if (!match) return;
    const num = parseFloat(match[0]);
    const percent = num / 100;
    setAcumulador(acumulator.replace(/(\d+(\.\d+)?)$/, String(percent)));
  }

  return (
    <div className='container'>
      <h1> Calculadora </h1>
      <div className='visor'>Resultado: {acumulator}</div>
      <div className='teclado'>

        <div className='tecla' onClick={handleBackspace}>Apagar</div>
        <div className='tecla' onClick={handleClear}>Zerar</div>
        <div className='tecla' onClick={handlePercent}>%</div>
        <div className='tecla' onClick={() => setAcumulador(acumulator + `/`)}>/</div>

        <div className='tecla' onClick={()=> {setAcumulador(acumulator + `7`)}}>7</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `8`)}}>8</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `9`)}}>9</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `*`)}}>*</div>

        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `4`)}}>4</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `5`)}}>5</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `6`)}}>6</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `-`)}}>-</div>

        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `1`)}}>1</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `2`)}}>2</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `3`)}}>3</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `+`)}}>+</div>

        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `0`)}}>0</div>
        <div className='tecla'onClick={()=> {setAcumulador(acumulator + `,`)}}>,</div>
        <div className='tecla'onClick={evaluate}>=</div>
        </div>
      </div>
  );
}


export default app;

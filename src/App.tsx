import { useState } from 'react';
import './App.css'

function App() {

  const [contador, setContador] = useState("");

  function evaluate(){
    setContador(eval(contador));
  }


  return (
    <>
      <div className='container'>
        <div className='cxcalc'>
        <h1>Calculadora</h1>
        <div className='visor'>Resultado:{contador}</div>
        <div className='teclado'>
          <div className='tecla' onClick={()=>{setContador(contador+"1")}}>1</div>
          <div className='tecla' onClick={()=>{setContador(contador+"2")}}>2</div>
          <div className='tecla' onClick={()=>{setContador(contador+"3")}}>3</div>
          <div className='tecla' onClick={()=>{setContador("")}}>C</div>
          <div className='tecla' onClick={()=>{setContador(contador+"4")}}>4</div>
          <div className='tecla' onClick={()=>{setContador(contador+"5")}}>5</div>
          <div className='tecla' onClick={()=>{setContador(contador+"6")}}>6</div>
          <div className='tecla' onClick={()=>{setContador(contador+"+")}}>+</div>
          <div className='tecla' onClick={()=>{setContador(contador+"7")}}>7</div>
          <div className='tecla' onClick={()=>{setContador(contador+"8")}}>8</div>
          <div className='tecla' onClick={()=>{setContador(contador+"9")}}>9</div>
          <div className='tecla' onClick={()=>{setContador(contador+"-")}}>-</div>
          <div className='tecla' onClick={()=>{setContador(contador+"/")}}>/</div>
          <div className='tecla' onClick={()=>{setContador(contador+"0")}}>0</div>
          <div className='tecla' onClick={()=>{setContador(contador+"*")}}>*</div>
          <div className='tecla' onClick={evaluate}>=</div>
        </div>
        </div>
      </div>
    </>
  );
}

export default App

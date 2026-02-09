
import { useState } from 'react';
import './App.css'

function App() {
    const [calculador, setCalculador] = useState("");

    function calcular(){
        setCalculador(eval(calculador))
    }

    return (
        <div className='corpo'>
            <div className='visor'>{calculador}</div>
            <div className='botoes'>

                <button className='btn-num' onClick={()=>{setCalculador(calculador+"1")}}>1</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"2")}}>2</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"3")}}>3</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"/")}}>/</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"4")}}>4</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"5")}}>5</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"6")}}>6</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"*")}}>*</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"7")}}>7</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"8")}}>8</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"9")}}>9</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"-")}}>-</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"0")}}>0</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+".")}}>.</button>
                <button className='btn-num'onClick={calcular}>=</button>
                <button className='btn-num' onClick={()=>{setCalculador(calculador+"+")}}>+</button>
                <button className='btn-num' onClick={()=>{setCalculador("")}}>C</button>
                
            </div>
        </div>

    )
}

export default App

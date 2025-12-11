import React, { useState } from "react"
import Container from '@mui/material/Container'
import { useFormState } from "react-dom"

export default function Calculator(){
    const[num, setNum] = useState(0)
    const[oldnum, setOldNum] = useState(0)
    const[operador, setOperador] = useState()

    function enserirValor(valor){
        if(num == 0){
            setNum(valor.target.value);
        }else{
            setNum(num + valor.target.value);
        }
    }

    function limpar(e){
        setNum(0);
    }

    function porcentagem(){
        setNum(num/100);
    }

    function operadores(e){
        setOperador(e.target.value);
        setOldNum(num);
        setNum(0);
    }

    function calcular(){
        const num1 = parseFloat(oldnum); 
        const num2 = parseFloat(num);

        let resultado;

        if(operador === "+"){
            resultado = eval(num1 + num2);
        }else if(operador === "-"){
            resultado = eval(num1 - num2);
        }else if(operador === "*"){
            resultado = eval(num1 * num2);
        }else if(operador === "/"){
            resultado = eval(num1 / num2);
        }

        setNum(resultado);
    }

    return(
        <Container maxWidth = 'xs'>
            <div className="wrapper">
                <div className="display">{num}</div>
                <button className="azul" onClick={limpar}>AC</button>
                <button className="quasecinza">()</button>
                <button className="quasecinza" onClick={porcentagem}>%</button>
                <button className="quasecinza" onClick={operadores} value={"/"}>/</button>
                <button className="cinza" onClick={enserirValor} value={1}>1</button>
                <button className="cinza" onClick={enserirValor} value={2}>2</button>
                <button className="cinza" onClick={enserirValor} value={3}>3</button>
                <button className="quasecinza" onClick={operadores} value={"*"}>*</button>
                <button className="cinza" onClick={enserirValor} value={4}>4</button>
                <button className="cinza" onClick={enserirValor} value={5}>5</button>
                <button className="cinza" onClick={enserirValor} value={6}>6</button>
                <button className="quasecinza" onClick={operadores} value={"-"}>-</button>
                <button className="cinza" onClick={enserirValor} value={7}>7</button>
                <button className="cinza" onClick={enserirValor} value={8}>8</button>
                <button className="cinza" onClick={enserirValor} value={9}>9</button>
                <button className="quasecinza" onClick={operadores} value={"+"}>+</button>
                <button className="cinza" onClick={enserirValor} value={0}>0</button>
                <button className="cinza" onClick={enserirValor} value={"."}>,</button>
                <button className="cinza">DEL</button>
                <button className = "brancoroseado" onClick={calcular} value={setNum}>=</button>
            </div>
        </Container>
    )
}
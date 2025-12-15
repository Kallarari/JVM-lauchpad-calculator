import { useState } from 'react'
import Display from '../Display/index'
import Keypad from '../Keypad/index'


function index() {
  
     // state que guarda o que o usuario digita
  const [expression, setExpression] = useState("")

  // state que guarda o resultado final
  const [result, setResult] = useState("")

  // recebe valor dos botoes e junta na expressao
  function handleInput(value) {
    setExpression(expression + value)
  }

  // limpa tudo da calculadora
  function handleClear() 
  {

    setExpression("")
     setResult("")
  }

  // calcula o resultado quando clica no igual
  function handleEqual() {
    try {
      // faz o calculo da conta
      const evalResult = eval(expression)
      setResult(evalResult.toString())
    } catch (error) {
      // se der erro mostra erro na tela
      setResult("Erro")
    }
  }

  // transfrma o valor em porcentagem
  function handlePercentage() {
    try 
    {
      const evalResult = eval(expression) / 100

      setResult(evalResult.toString())
    } catch (error) {
      setResult("Erro")
    }
  }

  // apaga o ultimo caracter digitado
  function handleDelete() {

    setExpression(expression.slice(0, -1))
  }


  return (
    <div>
    
      <Display result={result} expression={expression} />

      
      <Keypad 
        onInput={handleInput}
        onClear={handleClear}
        onEqual={handleEqual}
        onPercentage={handlePercentage}
        onDelete={handleDelete}></Keypad>

    </div>
  )
}

export default index

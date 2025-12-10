import { Button } from "./Components/Button"
import { Input } from "./Components/Input"
import { Container, Content } from "./styles"
import { useState } from "react"

function App() {
  const [currentNumber, setCurrentNumber] = useState('0')
  const [firstNumber, setFirstNumber] = useState('0')
  const [operation, setOperation] = useState('')
  
  const handlerOnClear = () => {
    setCurrentNumber('0')
    setFirstNumber('0')
    setOperation('')
  }

    const handleAddNumber = (number:string) => {
    setCurrentNumber(prev =>`${prev === '0'? '' : prev}${number}` )
  }

  const handleSumNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0')
      setOperation('+')
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(String(sum))
      setFirstNumber('0')
      setOperation('')
    }
  }

  const handleRemNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0')
      setOperation('-')
    } else {
      const rem = Number(firstNumber) - Number(currentNumber);
      setCurrentNumber(String(rem))
      setFirstNumber('0')
      setOperation('')
    }
  }
  
  const handleMultNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0')
      setOperation('*')
    } else {
      const mult = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(String(mult))
      setFirstNumber('0')
      setOperation('')
    }
  }

  const handleDivisionNumbers = () => {
    if (firstNumber === '0') {
      setFirstNumber(currentNumber);
      setCurrentNumber('0')
      setOperation('/')
    } else {
      const division = Number(firstNumber) / Number(currentNumber);
      setCurrentNumber(String(division))
      setFirstNumber('0')
      setOperation('')
    }
  }

  const handleEquals = () => {
    if (firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
      switch (operation) {
        case '+':
          handleSumNumbers();
          break;
        case '-':
          handleRemNumbers();
          break;
        case '*':
          handleMultNumbers();
          break;
        case '/':
          handleDivisionNumbers();
          break;
        default:
          break;
      }
    }
  }

  return (
    <Container>
      <Content>

        <Input value={currentNumber } />

        <Button Click={() => handleAddNumber('7')} title={"7"}/>  
        <Button Click={() => handleAddNumber('8')} title={"8"}/>  
        <Button Click={() => handleAddNumber('9')} title={"9"}/>  
        <Button Click={handlerOnClear} title={"C"}/>  

        <Button Click={() => handleAddNumber('4')} title={"4"}/>  
        <Button Click={() => handleAddNumber('5')} title={"5"}/>  
        <Button Click={() => handleAddNumber('6')} title={"6"}/>  
        <Button Click={handleRemNumbers} title={"-"}/>  

        <Button Click={() => handleAddNumber('1')} title={"1"}/>  
        <Button Click={() => handleAddNumber('2')} title={"2"}/>  
        <Button Click={() => handleAddNumber('3')} title={"3"}/>  
        <Button Click={handleSumNumbers} title={"+"}/>  

        <Button Click={handleMultNumbers} title={"*"} />  
        <Button Click={() => handleAddNumber('0')} title={"0"}/>  
        <Button Click={handleDivisionNumbers} title={"/"}  />  
        <Button Click={handleEquals} title={"="}/>  
      </Content>
    </Container>
  )
}

export default App

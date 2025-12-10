import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import App from './App';


vi.mock("./Components/Button", () => ({
    Button: vi.fn(({ Click, title }) => (
        <button onClick={Click} data-testid={`button-${title}`}>{title}</button>
    ))
}))

vi.mock("./Components/Input", () => ({
    Input: vi.fn(({ value }) => (
        <input data-testid="display-input" value={value} />
    ))
}))

//qualquer coisa tirar esse trecho
vi.mock('./styles', () => ({
    Container: vi.fn(({ children }) => <div>{children}</div>),
    Content: vi.fn(({ children }) => <div>{children}</div>),
}))

const getDisplay = () => screen.getByTestId('display-input')


describe('App - Funcionalidade da Calculadora', () => {
    test('O display deve iniciar em "0"', () => {
        render(<App />)
        expect(getDisplay()).toHaveValue('0')
    })

    //------------------------------------------------

    test('Deve exibir o número clicado (ex: 123)', () => {
        render(<App />)

        fireEvent.click(screen.getByText('1'))
        fireEvent.click(screen.getByText('2'))
        fireEvent.click(screen.getByText('3'))

        expect(getDisplay()).toHaveValue('123')

    })

    test('Deve resetar o display para "0" ao clicar em "C"', () => {
        render(<App />)

        fireEvent.click(screen.getByText('7'))
        expect(getDisplay()).toHaveValue('7')

        fireEvent.click(screen.getByText('C'))
        expect(getDisplay()).toHaveValue('0')

    })

    test('Deve realizar a soma correta (1 + 2 = 3)', () => {
        render(<App />)

        fireEvent.click(screen.getByText('1'))
        fireEvent.click(screen.getByText('+'))
        expect(getDisplay()).toHaveValue('0')

        fireEvent.click(screen.getByText('2'))
        fireEvent.click(screen.getByText('='))
        expect(getDisplay()).toHaveValue('3')
    })

    test('Deve realizar a subtração correta (5 - 3 = 2)', () => {
        render(<App />);

        fireEvent.click(screen.getByText('5'))
        fireEvent.click(screen.getByText('-'))
        expect(getDisplay()).toHaveValue('0')

        fireEvent.click(screen.getByText('3'))
        fireEvent.click(screen.getByText('='))
        expect(getDisplay()).toHaveValue('2')

    })


    test('Deve realizar a multiplicação correta (4 * 5 = 20)', () => {
        render(<App />);

        fireEvent.click(screen.getByText('4'))
        fireEvent.click(screen.getByText('*'))
        expect(getDisplay()).toHaveValue('0')

        fireEvent.click(screen.getByText('5'))
        fireEvent.click(screen.getByText('='))

        expect(getDisplay()).toHaveValue('20')
    })

    test('Deve realizar a divisão correta (10 / 2 = 5)', () => {
        render(<App />);

        fireEvent.click(screen.getByText('1'))
        fireEvent.click(screen.getByText('0'))
        fireEvent.click(screen.getByText('/'))
        expect(getDisplay()).toHaveValue('0')

        fireEvent.click(screen.getByText('2'))
        fireEvent.click(screen.getByText('='))

        expect(getDisplay()).toHaveValue('5')
    });


})

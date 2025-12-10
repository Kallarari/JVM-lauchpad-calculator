import { useState } from "react";
import Swal from "sweetalert2";
import style from "./calculator.module.css"
import Footer from "../Footer";
import Navbar from "../Navbar";
import deletar from "../../assets/delete_120224.ico";
import historico from "../../assets/history-clock-button_icon-icons.com_72701.ico";
import horario from "../../assets/3643779-clock-hour-ticker-time-times_113446.ico";
import raizQuadrada from "../../assets/squareroot_cuadrad_3928.ico";

function mostrarHoras() {
    const agora = new Date();
    const horas = agora.getHours().toString().padStart(2, '0');
    const minutos = agora.getMinutes().toString().padStart(2, '0');
    const segundos = agora.getSeconds().toString().padStart(2, '0');
    const horarioFormatado = `${horas}:${minutos}:${segundos}`;
    Swal.fire(`Hora atual: ${horarioFormatado}`);
}
 

function Calculator() {
    const [numero1, setNumero1] = useState<number | null>(null);
    const [numero2, setNumero2] = useState<number | null>(null);
    const [operacao, setOperacao] = useState<string | null>(null);
    const [resultado, setResultado] = useState<number | null>(null);
    const [input, setInput] = useState<string>("");

    function enviarNumero(valor: number | string) {
        const ch = String(valor);
        // evita múltiplos pontos
        if (ch === "." && input.includes('.')) return;
        // concatena ao input (persistindo os dígitos digitados)
        setInput((prev) => (prev === "0" && ch !== ".") ? ch : prev + ch);
    }

    function enviarOperacao(op: string) {
        // se há um número digitado no input, usa como numero1
        if (input !== "") {
            setNumero1(parseFloat(input));
            setInput("");
        } else if (numero1 === null && resultado !== null) {
            // usar resultado anterior como operando
            setNumero1(resultado);
            setResultado(null);
        }
        setOperacao(op);
    }

    function calcular() {
        // obtém operandos: prioriza input para o segundo operando
        const a = numero1 !== null ? numero1 : (input !== "" ? parseFloat(input) : null);
        const b = input !== "" ? parseFloat(input) : numero2;

        if (a === null || (b === null && operacao !== "√") || operacao === null) {
            Swal.fire("Você precisa preencher todos os campos!");
            return;
        }

        let res: number;
        switch (operacao) {
            case "+":
                res = a + (b as number);
                break;
            case "-":
                res = a - (b as number);
                break;
            case "x":
                res = a * (b as number);
                break;
            case "/":
                res = a / (b as number);
                break;
            case "%":
                res = a % (b as number);
                break;
            case "√":
                res = Math.sqrt(a);
                break;
            default:
                res = 0;
        }

        // persiste resultado no input para permitir encadeamento
        setResultado(res);
        setInput(String(res));
        setNumero1(res);
        setNumero2(null);
        setOperacao(null);
    }

    const displayText = resultado !== null
        ? String(resultado)
        : `${numero1 !== null ? String(numero1) : ""}${operacao ? " " + operacao + " " : ""}${input !== "" ? input : (numero2 !== null ? String(numero2) : "")}`.trim();

        function apagar() {
            setNumero1(null);
            setNumero2(null);
            setOperacao(null);
            setResultado(null);
            setInput("");
        }

    return(
        <>

        <Navbar />
            <div className={style.bodyDaCalculadora}>
            
                <h1>Calculadora Digital</h1>
                <div className={style.telaRespostaCalculos}>
                    {/* aqui vai ser a tela que vai mostrar o resultado dos calculos */}
                    <div className={style.resultados}>
                        {displayText}
                    </div>
                </div>
                <div className={style.areaBotoesCalculadora} >
                    <div className={style.container}>
                        {/* vai ficar cada div correspondente aos número da calculadora */}
                        <div className={style.containerNumeros}>
                            <div><button onClick={() => enviarNumero(1)}>1</button></div>
                            <div><button onClick={() => enviarNumero(2)}>2</button></div>
                            <div><button onClick={() => enviarNumero(3)}>3</button></div>
                            <div><button onClick={() => enviarNumero(4)}>4</button></div>
                            <div><button onClick={() => enviarNumero(5)}>5</button></div>
                            <div><button onClick={() => enviarNumero(6)}>6</button></div>
                            <div><button onClick={() => enviarNumero(7)}>7</button></div>
                            <div><button onClick={() => enviarNumero(8)}>8</button></div>
                            <div><button onClick={() => enviarNumero(9)}>9</button></div>
                            <div><button onClick={() => enviarNumero('.')}>.</button></div>
                            <div><button onClick={() => enviarNumero(0)}>0</button></div>
                            <div><button onClick={() => enviarNumero('.')}>,</button></div>
                        </div>
                            {/* vai ficar cada div correspondente as operações aritimética da calculadora */}
                        <div className={style.containerModosDeCalculo}>
                            <div><button onClick={() => enviarOperacao("+")}>+</button></div>
                            <div><button onClick={() => enviarOperacao("-")}>-</button></div>
                            <div><button onClick={() => enviarOperacao("x")}>x</button></div>
                            <div><button onClick={() => enviarOperacao("/")}>/</button></div>
                            <div><button onClick={() => enviarOperacao("%")}>%</button></div>
                            <div><button onClick={() => enviarOperacao("√")}><img src={raizQuadrada} alt="raiz quadrada" /></button></div>
                        </div>

                            {/* vai ficar cada div correspondente as ações da calculadora */}
                        <div className={style.containeracao}>
                            <div><button onClick={calcular} >=</button></div>
                            <div><button onClick={apagar} ><img src={deletar} alt="Apagar" /></button></div>
                            <div><button><a href="/calculadora"><img src={historico} alt="atualizar" /></a></button></div>
                            <div><button onClick={mostrarHoras} ><img src={horario} alt="Mostrar hora" /></button></div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>

    );
}

export default Calculator;
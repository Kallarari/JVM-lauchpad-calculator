const visor = document.getElementById("visor");
const botoes = document.querySelectorAll("button");

botoes.forEach(botao => {
    botao.onclick = () => {
        const valor = botao.textContent;

        const operadores = ["+", "-", "*", "/", "."];

        // Limpar
        if (valor === "Limpar") {
            visor.value = "";
            return;
        }

        // Se o visor está com erro, apaga no próximo clique
        if (visor.value === "Erro") {
            visor.value = "";
        }

        // Resultado
        if (valor === "=") {
            try {
                visor.value = eval(visor.value);
            } catch {
                visor.value = "Erro";
            }
            return;
        }

        // Impede dois operadores seguidos
        if (operadores.includes(valor) && operadores.includes(visor.value.slice(-1))) {
            return;
        }

        visor.value += valor;
    };
});

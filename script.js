const btnSim = document.getElementById("sim");
const btnNao = document.getElementById("nao");
const resultado = document.getElementById("resultado");

// Quando clicar no NÃO
btnNao.addEventListener("click", () => {
    resultado.innerHTML = "";
});

// Função para mover o botão SIM
function moverBotao() {
    // Muda para absolute quando começa a fugir
    btnSim.style.position = "absolute";

    const largura = window.innerWidth - btnSim.offsetWidth;
    const altura = window.innerHeight - btnSim.offsetHeight;

    const x = Math.random() * largura;
    const y = Math.random() * altura;

    btnSim.style.left = x + "px";
    btnSim.style.top = y + "px";
}

// Faz o botão SIM fugir no PC e no celular
btnSim.addEventListener("mouseover", moverBotao); // PC
btnSim.addEventListener("touchstart", moverBotao); // Celular
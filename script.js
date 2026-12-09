//Atividade 1

const idade = 20;

if (idade >= 18) {
    console.log("Maior de idade");
}

else {
    console.log("Menor de idade");
}

//atividade 2

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//Atividade 3

const tecnologias = ["HTML", "CSS", "JavaScript", "Git"];

tecnologias.forEach(function(tecnologia) {
    console.log(tecnologia);
});

//Atividade 4

const titulo = document.querySelector("#TexAlterar");

const botao = document.querySelector("#BotaoAlterar");

botao.addEventListener("click", function() {
    titulo.textContent = "Texto Alterado com Sucesso!";
});

//Atividade 5

const quadrado= document.querySelector(".caixa");

const botao2 = document.querySelector("#BAlterar");

botao2.addEventListener("click", function() {
    quadrado.classList.toggle("caixaAtivo");
});

//Atividade 6

const CaixaTexto = document.querySelector("#CaixaTexto");

const botao3 = document.querySelector("#botao3");

const texto = document.querySelector(".texto");

botao3.addEventListener("click", function(event){
    texto.textContent = CaixaTexto.value;
    event.preventDefault();
});
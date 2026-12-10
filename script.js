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

const texto = document.querySelector(".Texto");

botao3.addEventListener("click", function(event){
    texto.textContent = CaixaTexto.value;
    event.preventDefault();
});

//atividade 7

const VIInput = document.querySelector(".VIdade");

const VIButton = document.querySelector(".VIButton");

const VIText = document.querySelector(".VIText");

VIButton.addEventListener("click", function(event){
    event.preventDefault();
    if (VIInput.value < 18){
    VIText.textContent = "Acesso Negado";
    }
    else {
    VIText.textContent = "Acesso liberado";
    }
});

//Atividade 8 e 9


const CaixaTexto2 = document.querySelector("#CaixaTexto2");

const CLista = document.querySelector(".CLista");

const ListaLista = document.querySelector(".ListaLista");

CLista.addEventListener("click", function(event) {
    event.preventDefault();

    if (CaixaTexto2.value !== "") {
        const li = document.createElement("li");
        li.textContent = CaixaTexto2.value;
        ListaLista.appendChild(li);
        CaixaTexto2.value = "";
        li.addEventListener("click", function() {
            li.remove();
        });

    }
});

//Atividade 10

const Formulario = document.querySelector(".Formulario");

const Nome = document.querySelector(".Nome");

const Feedback = document.querySelector(".Feedback");

Formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    Feedback.textContent = "Olá, " + Nome.value + " Isso é uma mensagem de confirmação.";
});
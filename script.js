const botoes = document.querySelectorAll(".buttom");

let avaliacao = "";


botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        botoes.forEach(b => b.classList.remove("active"));

        botao.classList.add("active");

        avaliacao = botao.innerText;

    });

});



document.querySelector("#enviar").addEventListener("click", () => {


    let comentario = document.querySelector("#comentario").value;


    let dados = {

        avaliacao: avaliacao,
        comentario: comentario

    };


    emailjs.send(
        "service_i5kv73i",
        "template_ptfj4fk",
        dados
    )

    .then(() => {

        alert("Feedback enviado com sucesso! ✅");

    })

    .catch((erro)=>{

        console.log(erro);
        alert("Erro ao enviar feedback ❌");

    });


});
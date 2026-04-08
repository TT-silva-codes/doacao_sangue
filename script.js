let doadores = [];

document.getElementById("formulario").addEventListener("submit", function (e) {
    e.preventDefault();
    let valido = true;

    let nome = document.getElementById("nome").value;
    let sobrenome = document.getElementById("sobrenome").value;
    let email = document.getElementById("email").value;
    let idade = document.getElementById("idade").value;
    let peso = document.getElementById("peso").value;
    let sangue = document.getElementById("sangue").value;
    let telefone = document.getElementById("telefone").value;
    let estado = document.getElementById("estado").value;
    let cidade = document.getElementById("cidade").value;

    let campos = ["nome", "sobrenome", "email", "idade", "peso", "sangue", "telefone", "estado", "cidade"];
    let erros = document.getElementsByClassName("erro");

    for (let i = 0; i < campos.length; i++) {
        erros[i].textContent = "";
        let valor_campo = document.getElementById(campos[i]).value;

        if (valor_campo === "") {
            erros[i].textContent = "Preencha este campo, ele é obrigatório!";
            valido = false;
        }
    }

    if (valido === false) return;

    if (idade < 16) return alert("Você precisa ter no mínimo 16 anos.");
    if (!email.includes("@")) return alert("Insira um e-mail válido.");
    if (peso < 50) return alert("Você precisa pesar no mínimo 50kg.");
    if (isNaN(telefone)) return alert("Insira apenas números no seu telefone.");

    let novo_doador = {
        Nome: nome + sobrenome,
        Email: email,
        Idade: idade,
        Peso: peso,
        Sangue: sangue,
        Telefone: telefone,
        Cidade: cidade,
        Estado: estado
    };

    doadores.push(novo_doador);
    console.log(doadores);

    alert("Seu cadastro foi realizado com sucesso!");

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = 
     $(nome); Tipo: $(sangue); ($(cidade));

    document.getElementById("formulario").reset();
})

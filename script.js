document.getElementById("btnSaudacao").addEventListener("click", function () {
    let nome = document.getElementById("nome").value;
    if (nome.trim() === "") {
        alert("Por favor, digite seu nome!");
    } else {
        alert("Olá " + nome + "! Obrigado por visitar meu site.");
    }
});

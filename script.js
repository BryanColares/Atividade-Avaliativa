// Script simples para mostrar curiosidades sobre o filme
document.getElementById("botaoCuriosidade").addEventListener("click", mostrarCuriosidade);

function mostrarCuriosidade() {
    const curiosidades = [
        "Broly é um personagem criado originalmente em 1993, mas foi reimaginado no filme de 2018.",
        "O filme foi o primeiro da franquia Dragon Ball Super lançado nos cinemas.",
        "A animação foi feita com uma mistura de estilos 2D e 3D.",
        "Goku e Vegeta treinam juntos pela primeira vez para enfrentar Broly!"
    ];

    // Escolhe uma curiosidade aleatória
    const curiosidadeAleatoria = curiosidades[Math.floor(Math.random() * curiosidades.length)];
    document.getElementById("curiosidade").innerText = curiosidadeAleatoria;
}

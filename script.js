const texto = "ALUVENCE ESQUADRIAS DE ALUMINIO";
const titulo = document.getElementById("titulo");
let index = 0;


function digitar() {
    if (index < texto.length) {
        titulo.textContent += texto.charAt(index);
        index++;
        setTimeout(digitar, 100); // velocidade da digitação
    }
}


digitar();
const MetParse = document.getElementById("MetParse");

const Mostrarstringify = document.getElementById("stringify");

const inputMetParse = document.getElementById("inputMetParse");

const objeto = { Nombre: "juan" }
const ObjetoStringify = JSON.stringify(objeto);
const ParseJson = JSON.parse(ObjetoStringify)                                                                             //ParseJson.Nombre}
//JSON.parse(): Transforma un string que ya tienes en tu mano (variable o LocalStorage) en un objeto.
Mostrarstringify.textContent = `El resultado de stringify es: ${ObjetoStringify} y el parseado de json a  obejto devuelta es:${ParseJson} `;

function SumarParse(NumeroParseado) {
    const resultado = NumeroParseado + 10;
    MetParse.textContent = `El resultado de sumar 10 es: ${resultado}`;

}

inputMetParse.addEventListener("input", (event) => {

    const valor = event.target.value;
    const NumeroParseado = parseInt(valor);
    SumarParse(NumeroParseado);
})


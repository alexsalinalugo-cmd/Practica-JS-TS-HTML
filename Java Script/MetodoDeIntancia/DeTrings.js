const Input1 = document.getElementById("Input1");

const Input2 = document.getElementById("Input2");
const MostrarLista = document.getElementById("MostrarLista");


const Minu = document.getElementById("Tolowercase");
const mayu = document.getElementById("toUpperCase");
const Esp = document.getElementById("trim");
const sli = document.getElementById("slice")
const repla = document.getElementById("replace")
repla.textContent = "Hola Mundo".replace("Mundo", "Goku");
let personajes = ["Naruto", "Luffy", "Goku", "Tanjiro"]

function Mostrado(Nombre) {
    MostrarLista.innerHTML = Nombre.map(Nombre => `<li>${Nombre}</li>`).join("");
}


Input1.addEventListener('input', (event) => {
    Minu.textContent = event.target.value.toLowerCase();
    mayu.textContent = event.target.value.toUpperCase();
    Esp.textContent = event.target.value.trim();
    sli.textContent = event.target.value.trim().slice(0, 4);

});

Input2.addEventListener('input', (event) => {
    const Buscado = event.target.value.trim().toLowerCase();// Method Chaining."Encadenamiento de Métodos"

    const filtrados = personajes.filter(personaje => personaje.toLocaleLowerCase().includes(Buscado))

    Mostrado(filtrados)
});

Mostrado(personajes);

/*
.toLowerCase(): Pasa todo a minúsculas.

.toUpperCase(): Pasa todo a MAYÚSCULAS.

.trim(): Quita los espacios vacíos al inicio y al final.

.includes("texto"): Devuelve true si el texto contiene lo que buscas.

.slice(inicio, fin): Corta un pedazo del texto.

.replace("A", "B"): Cambia una parte del texto por otra.


*/
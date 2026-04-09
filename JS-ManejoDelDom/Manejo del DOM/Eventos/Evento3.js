let Contador = 0;
let IdDiIntervalo = null;
const Contenedor = document.getElementById("Contenedor");

const MostrarContador = document.getElementById("Contador");



function Resultado() {
    MostrarContador.innerHTML = `<h1>Contador ${Contador}</h1>`;
}
Contenedor.addEventListener("click", (event) => {//event) es un objeto que el navegador crea con TODA la información de lo que pasó.
    //event.target es el elemento que se tocó, el que disparó el evento.
    const BotonTocado = event.target;
    const AccionBoton = BotonTocado.getAttribute("data-accion");

    if (AccionBoton === "Empezar") {
        if (!IdDiIntervalo) {
            IdDiIntervalo = setInterval(() => //Aca guardamos el id del contador para poder pausarlo
            {
                Contador++;
                Resultado();
            }, 1000);
        }

        BotonTocado.textContent = "Corriendo";
    }
    else if (AccionBoton === "Pausar") {
        clearInterval(IdDiIntervalo);//con este lo pausamos
        IdDiIntervalo = null;//y lo ponemos en null
        const Cambiarbtm = document.querySelector('[ data-accion="Empezar"] ');//sirve para seleccionar el elemnto con ese atribto
        Cambiarbtm.textContent = "Reanudar";
    }
    else if (AccionBoton === "Reset") {
        Contador = 0;
    }
    Resultado();
});

Resultado();
//Especificamos el tipo de elemento
const Texto = document.getElementById("Texto");
const Contenedor = document.getElementById("Contenedor") as HTMLElement;
let Contador: number = 0;
let IdContador: number | null = null


function Mostrar() {
    Texto ? Texto.textContent = `Contador: ${Contador}` : console.log("Error no se esncuentra elemento del dom con ese id")
}


Contenedor?.addEventListener('click', (e) => {
    const BotonTocado = e.target as HTMLElement
    const AccionBoton = BotonTocado.getAttribute("data-accion");

    if (AccionBoton === "Empezar") {
        if (!IdContador) {
            IdContador = setInterval(() => {
                Contador++;
                Mostrar()
            }, 1000);
        }
    }
    else if (AccionBoton === "Pausar") {
        if (IdContador !== null) {
            clearInterval(IdContador);
            IdContador = null
            const CambiarTxtBtn = document.querySelector('[data-accion="Empezar"]')
            CambiarTxtBtn ? CambiarTxtBtn.textContent = "Reanudar" : console.log("no se encomntro el elemento del doom con ese id")
        }
    }
    else if (AccionBoton === "Resetear") {
        if (IdContador !== null) {
            clearInterval(IdContador);
            IdContador = null


        }
        Contador = 0
    }
    Mostrar()
})

Mostrar()
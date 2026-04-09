const Input = document.getElementById("Input") as HTMLInputElement;
const Contenedor = document.getElementById("Contenedor") as HTMLElement
const Lista = document.getElementById("Lista") as HTMLElement
const TextoE = document.getElementById("TextError") as HTMLElement

function AgregarTarea(): void {
    if (Input.value.trim() !== "") {
        TextoE.textContent = " "
        const TareaNueva = document.createElement("li")
        TareaNueva.innerHTML = `${Input.value} <button data-accion="Eliminar">Borrar</button>`
        Lista.appendChild(TareaNueva);
        Input.value = "";
    }
    else if (Input.value.trim() === "") {

        TextoE.textContent = "Ingrese algo antes de enviar"
    }
}
function EliminarTarea(BotonTocado: HTMLElement) {
    const ElimarElemento = BotonTocado.parentElement
    ElimarElemento?.remove()
}

Contenedor.addEventListener('click', (e) => {
    const BotonTocado = e.target as HTMLElement
    const Accion = BotonTocado.getAttribute("data-accion")
    if (Accion === "Agregar") { AgregarTarea(); }
    else if (Accion === "Eliminar") {
        EliminarTarea(BotonTocado)
    }
})




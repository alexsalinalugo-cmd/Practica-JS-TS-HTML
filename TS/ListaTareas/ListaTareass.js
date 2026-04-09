const Input = document.getElementById("Input");
const Contenedor = document.getElementById("Contenedor");
const Lista = document.getElementById("Lista");
const TextoE = document.getElementById("TextError");
function AgregarTarea() {
    if (Input.value.trim() !== "") {
        TextoE.textContent = " ";
        const TareaNueva = document.createElement("li");
        TareaNueva.innerHTML = `${Input.value} <button data-accion="Eliminar">Borrar</button>`;
        Lista.appendChild(TareaNueva);
        Input.value = "";
    }
    else if (Input.value.trim() === "") {
        TextoE.textContent = "Ingrese algo antes de enviar";
    }
}
function EliminarTarea(BotonTocado) {
    const ElimarElemento = BotonTocado.parentElement;
    ElimarElemento?.remove();
}
Contenedor.addEventListener('click', (e) => {
    const BotonTocado = e.target;
    const Accion = BotonTocado.getAttribute("data-accion");
    if (Accion === "Agregar") {
        AgregarTarea();
    }
    else if (Accion === "Eliminar") {
        EliminarTarea(BotonTocado);
    }
});
export {};
//# sourceMappingURL=ListaTareass.js.map
let Contador = 0;

//Este es un elemmto padrre que tiene varios hijos botones
const Contenedor = document.getElementById("Contenedor");

const MostrarContador = document.getElementById("Contador");

//Aca el padre escucha a sus hijos con event 
Contenedor.addEventListener("click", (event) => {
    const boton = event.target; //aqui se obtiene el elemento que se hizo click con target
    const accion = boton.getAttribute("data-accion"); //aqui se obtiene el valor del atributo data-accion del boton para poder 
    // diferenciar que boton se hizo click y manipular la accion del contador

    //Condicional que usamos para accionar 
    if (accion === "Sumar") {
        Contador++;
    }
    else if (accion === "Restar") {
        Contador--;
    }
    else if (accion === "Reiniciar") {
        Contador = 0;
    }
    Resultado();// llamada a ala funcion para actualizar el nuevo resultado despues de la accion


});
function Resultado() {
    MostrarContador.innerHTML = `<h1>Resultado de tu accion ${Contador} </h1>`;//Template Literals se le dice alas comillas dobladas
}
Resultado();//Carga inicial que muestra el contador en 0
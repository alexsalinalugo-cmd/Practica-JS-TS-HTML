
//Aca este es un evento de click a un elemento del Dom que es un boton
//que solo escucha a ese boton asignado 

const boton = document.getElementById("boton");

boton.addEventListener("click", () => {
    alert("hiciste click en el boton")
})
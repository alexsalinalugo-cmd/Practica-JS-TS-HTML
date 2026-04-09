const Lista = document.getElementById("Lista");
const tarea = document.createElement("li");

async function Peticion() {
    try {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        const data = await respuesta.json();



        tarea.innerHTML = data.map(data => `<li>${data.title}</li><strong>${data.completed ? "✅" : "❌"}</strong>`).join("");
        Lista.appendChild(tarea);
    }
    catch (error) {
        console.log('Error en la petición:', error);
    }

}







Peticion();


/*
fetch funciona con Promesas. Una promesa es como un ticket de una hamburguesería: te lo dan ahora, pero la hamburguesa (los datos) 
llegará en un rato
async: Le avisa a JavaScript que dentro de esta función habrá procesos que tardan tiempo.

await: Detiene la ejecución de esa función hasta que la promesa se resuelva. Lo bueno es que no congela el resto del navegador.

try...catch: Es el airbag del programador. Si el servidor se cae o la URL está mal, el código entra en el catch y no rompe toda la página. */
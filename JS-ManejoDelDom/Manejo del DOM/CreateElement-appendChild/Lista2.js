
//Agarramos los elementos DOM en variables

const Contenedor = document.getElementById("Contenedor");
const Lista = document.getElementById("MiLista");

const Input = document.getElementById("MiInput");




//Escuchamos los eventos click en el contenedor y guardamos en event

Contenedor.addEventListener('click', (event) => {
    const BotonTocado = event.target;//guradamos el boton especifico que se toco
    const AccionBoton = BotonTocado.getAttribute("data-accion");// y sacamos su atributo para poder diferenciarlos

    //Hacemos la comparacion 
    // con input.value logramos sacar el valor del input no hace falta escuchar el evento con addEventListener
    //eso solo lo hacemos cuando queremos detectar el cambio de valor en el input pero como lo que queremos es sacar el valor al
    //  momento de tocar el boton no hace falta escuchar el evento del input
    if (Input.value != "" && AccionBoton === "Agregar") {
        //creamos el nuevo elemnto con su debido contennido
        const NuevoItem = document.createElement("lI");
        NuevoItem.innerHTML = `${Input.value} <button data-accion="Eliminar">Eliminar</button> `
        Lista.appendChild(NuevoItem);
        Input.value = "";
    }
    else if (AccionBoton === "Eliminar") {
        const BorrarElemento = BotonTocado.parentElement;//Con esto sacamoss el pariente de la li que este caso es el boton que fue tocado y guardado en memoria
        BorrarElemento.remove();//Con esto borras todo el elemento on todo y pariente

    }

});


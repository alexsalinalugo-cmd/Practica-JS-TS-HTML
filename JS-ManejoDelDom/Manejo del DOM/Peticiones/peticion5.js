const Boton = document.getElementById("Boton");
const Input = document.getElementById('Input')
const Lista = document.getElementById('Lista');

Boton.addEventListener('click', async () => {

    const Texto = { title: Input.value, completed: false };//Contratos de API
    try {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST', // 1. Especificamos el método
            headers: {
                'Content-Type': 'application/json' // 2. Avisamos que enviamos JSON
            },
            body: JSON.stringify(Texto) // 3. Convertimos el objeto a texto
        });
        const data = await respuesta.json();//4. Convertimos la respuesta a un objeto JS para poder interactuar con ella
        console.log("peticion mandada:", data);
        const NuevoElemento = document.createElement('li');
        NuevoElemento.innerHTML = `${data.title} <button class="delete-btn" data-id="${data.id}">Eliminar</button>`; // Agrega un botón de eliminar
        Lista.appendChild(NuevoElemento);
        const DeleteButton = NuevoElemento.querySelector('.delete-btn');// Selecciona el botón de eliminar que esta en clase delete-btn
        DeleteButton.addEventListener('click', async () => {
            BorrarElemento(data.id, NuevoElemento);// esto se lo paso a la función borrar elemento para que se encargue de eliminar el elemento tanto del DOM como de la API
        });

    }
    catch (error) {
        console.log('Error en la petición:', error);
    }









});
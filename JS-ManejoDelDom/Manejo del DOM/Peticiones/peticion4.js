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
        NuevoElemento.textContent = data.title;
        Lista.appendChild(NuevoElemento);

    }
    catch (error) {
        console.log('Error en la petición:', error);
    }









});
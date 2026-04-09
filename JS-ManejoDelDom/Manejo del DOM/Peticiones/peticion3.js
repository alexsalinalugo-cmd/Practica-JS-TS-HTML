
async function Peticion() {
    const nuevaTarea = {
        title: "Aprender POST en JavaScript",
        completed: false,
        userId: 1
    };
    try {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST', // 1. Especificamos el método
            headers: {
                'Content-Type': 'application/json' // 2. Avisamos que enviamos JSON
            },
            body: JSON.stringify(nuevaTarea) // 3. Convertimos el objeto a texto
        });
        const data = await respuesta.json();
        console.log("Tarea creada:", data);

    }
    catch (error) {
        console.log('Error en la petición:', error);
    }

}







Peticion();


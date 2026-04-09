
async function Peticion() {
    try {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const data = await respuesta.json();
        console.log(data.email, data.name);

    }
    catch (error) {
        console.log('Error en la petición:', error);
    }

}







Peticion();


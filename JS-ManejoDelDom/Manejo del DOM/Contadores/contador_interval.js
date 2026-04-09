let contador = 0;


function ContadorEnImcremento() {
    const Home = document.getElementById("Home");
    Home.innerHTML = `<h1>Segundos ${contador}</h1>
    <p>Este es un contador</p>
    `
}


setInterval(() => {
    contador++;


    ContadorEnImcremento();//esta funcion es llamada cada un segundo para mostrar los cambios en este caso contador

}, 1000);

ContadorEnImcremento();// esto es mas estetico para que la pagina no se vea en blanco al principio
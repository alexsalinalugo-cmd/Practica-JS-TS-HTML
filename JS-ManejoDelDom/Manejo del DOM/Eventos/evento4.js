let Contador = 0;
const Contenedor = document.getElementById("Contenedor");
const Home = document.getElementById("Home");


function ContadorIncremento() {
    Home.innerHTML = `<div>Contador:${Contador}</div>`;
    if (Contador % 2 === 0) {
        Home.style.color = "red";

    }
    else {
        Home.style.color = "blue";
    }

}
function ContenedorDinput() {
    Contenedor.innerHTML = `<input type="text" placeholder="Escribe tu nombre aquí...">`;

}


setInterval(() => {
    Contador++;
    ContadorIncremento();// esto es lo  malo de vainilla actualiza cada un segundo el html y si nosotros tendriamos el input adentro 
    //no nos dejaria escribir xq se actualiza cada un segundo
}, 1000)

ContadorIncremento();
ContenedorDinput();

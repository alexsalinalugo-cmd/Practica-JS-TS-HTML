const body = document.getElementById("div1");

const Texto1: string = "esto es un cadena de texto en TS";

const Texto2: string = "esto es la seguna cadena de texto en ts";


const Nombre: string = "Alex";

const Edad: number = 16;



const Biografia: string = `hola soy${Nombre} y mi edad es ${Edad} y este es texto1${Texto1} y este es texto2${Texto2}`;


console.log(Biografia);

if (body) { body.textContent = Biografia; }

else { console.log("se esperaba un elemeto con ese id"); }

























const body = document.getElementById("div1");
const Texto1 = "esto es un cadena de texto en TS";
const Texto2 = "esto es la seguna cadena de texto en ts";
const Nombre = "Alex";
const Edad = 16;
const Biografia = `hola soy${Nombre} y mi edad es ${Edad} y este es texto1${Texto1} y este es texto2${Texto2}`;
console.log(Biografia);
if (body) {
    body.textContent = Biografia;
}
else {
    console.log("se esperaba un elemeto con ese id");
}
export {};
//# sourceMappingURL=string.js.map
//Se ejecuta una sola vez llegado al tiempo establecido
const body = document.getElementById("body");

setTimeout(() => {
    body.innerHTML = "<div>HOLA MUCHACHO</div>"
}, 3000)
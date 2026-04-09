const Input = document.getElementById("MiInput");
const Mensaje = document.getElementById("Mensaje");

Input.addEventListener('input', (event) => {
    const TextoInput = event.target.value;
    if (TextoInput.length < 5) {
        Mensaje.textContent = "Contraseña Debil";
        event.target.style.borderColor = "red";
    }
    else {
        Mensaje.textContent = "Contraseña Segura";
        event.target.style.borderColor = "green";

    }

});
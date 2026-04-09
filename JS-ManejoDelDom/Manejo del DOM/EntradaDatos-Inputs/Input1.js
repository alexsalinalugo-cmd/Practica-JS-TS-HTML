const Espejo = document.getElementById("Espejo");
const Input = document.getElementById("MiInput");

// Aca escuchamos el evento que hay en este 'input' y lo guardamos en la variable evento 
//event: La caja con la info del suceso (ej: se presionó una tecla).
//.target: El objeto del DOM que recibió la acción (el cuadro de texto).target es el elemento HTML completo y puedes acceder
//  a cualquiera de sus propiedades (id, class, placeholder, etc.).
//.value: El contenido actual que tiene ese cuadro de texto en ese preciso instante.
//Entonces sabido esto se lo pasamos al espejo
// o sea addevent escucha el evento en los inputs y lo guarda en la caja event y con target identificamos explicitamente que input
//fue el que mando tal evento y value contiene el contenido del evento de ese input

Input.addEventListener('input', (event) => {
    Espejo.innerHTML = event.target.value;




});
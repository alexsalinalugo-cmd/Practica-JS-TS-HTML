//son una agrupacion de datos que tiene sentido tenerlos 

// personake de anime
let nombre="tanjiro";
let anime="demons layer";
let edad=16;


//objeto literal
let personaje={
    //llave : valor   
    nombre:"tanjiro",
    anime:"demons layer",
    edad:16,

}

console.log(personaje);
//para mostrar algun elemento del objeto
console.log(personaje.nombre);
console.log(personaje ['anime']);

// esto es para cambiar algun elemento del objwto
personaje.edad = 13;
personaje['edad'] = 16;

// sirve para borrar algun elemento del objetos
delete personaje.anime;
console.log(personaje);
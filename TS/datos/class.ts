//class es una estructura de progrmacion orientada a objetos, la cual sirve para crear objetos que no solo tienen datos
//si  no tambien logica que tiene un comportamiento funciones/metodos


// Poder especial: Puedes usar la palabra new para crear instancias y tiene un constructor. Es como los modelos de SQLAlchemy que 
// tienen métodos.

// El ciclo de vida de un objeto hacia la DB
// El Molde (Class): Defines tu clase con sus campos (nombre, dni) y quizás algún método (como un validador interno).

// La Creación (new): Cuando el usuario llena un formulario, usas new MiClase(...) para crear un objeto real con esos datos.

// La Lógica: Antes de mandarlo a la DB, puedes usar los métodos de esa clase (por ejemplo, miObjeto.formatearDNI()).

// El Envío: Mandas ese objeto a través de una función (como la que hiciste en Python) que se encarga de hacer el INSERT en SQL.






//podes iniciar la variable con ? o poniendolo vacio " "
class Pelicula {
    Nombre: string = ""
    Actores?: string[]
    protagonista?: string;
    Guion?: string[]
    ////estoe es un metodo parecida a una funcion que esta dentro de las clases
    ProyectaEnCine() { console.log(`esta pelicula ${this.Nombre} esta siendo proyectada`) }
    //
    //aca contructor recibe los datos enviados x new y accediendo a los objetos de la clase con this construye el objeto
    constructor(nombre: string, actores: string[], protagonista: string, guion: string[]) {
        this.Nombre = nombre;
        this.Actores = actores;
        this.protagonista = protagonista;
        this.Guion = guion;
    }


}

const pelicula = new Pelicula("transportador", ["fyfy", "Wawa", "wewe", "wowo"], "fyfy", ["murio", "revivio"])//con new podemos instanciar la clases en una variable
//y le pasamos al contructor para que construya el objet

console.log(pelicula)






// 1. Type e Interface (Los Inspectores)
// Ellos no tocan el objeto. Solo lo miran y dicen: "Sí, esto tiene forma de Usuario" o "No, a esto le falta el DNI".

// Su función: Validar y transformar la "visión" que tienes del dato en el editor.

// En el mundo real: Son como un escáner de rayos X en el aeropuerto; ven lo que hay dentro, pero no pueden cambiar la maleta.

// 2. Class (La Fábrica)
// La clase crea el objeto y le mete los "motores" (la lógica) adentro.

// Su función: Construir el objeto y darle comportamiento.

// En el mundo real: Es como una fábrica de autos; no solo definen que el auto tiene 4 ruedas, sino que le ponen el motor para que el auto sepa cómo acelerar() o frenar().
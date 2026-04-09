
class Sorteo<T>//esto de t es un tipo de dato generico que luego le pasamos el dato
{

    private numero?: T;//private= "Esta variable solo existe y se puede usar dentro de las llaves { } de esta clase" lo hace mas seguro
    //para que solo se pueda manipular desde adentro con set y get

    constructor(private nombre: string) { }

    // setea/agrega ala variable numero un numero que le queeramos agregar
    setNumero(numero: T) {
        this.numero = numero
    }
    //agarra
    getNumero() {
        this.numero
    }
    //get y set es lo que se llama encapsulamiento

    //public significa que podemos acceder a este metodo fuera de la clase que es de salida string
    public sortear(): string {
        return `para ${this.nombre} este ticket es ${this.numero}`
    }
}

let sorteo = new Sorteo<number>("Alex FYFY")//instanciamos la class sorto en una vaariable y decimos que el dato generico que 
//vamos a pasar va a ser de tipo numero y tmb pasamos el dato de tipo string al contructor
//accedemos a la intancia/variable y seteamos el valor de tipo numero que quermos para el sorteo en este caso
sorteo.setNumero(10)
//y mostramos desde la instancia el metodo sortear 
console.log(sorteo.sortear())
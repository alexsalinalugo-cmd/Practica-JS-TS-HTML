
//Nosotros con class podemos darle fotrma a un objeto pero a la vez agregarle logica paraa accionar con cada objeto


//esta es la forma larga ...

class Prodcutos {
    //Atributos
    public id: number;
    public Nombre: string;
    public Precio: number;
    public Descuento: number = 0

    constructor(id: number, Nombre: string, Precio: number) //el Constructor recibe los argumentos (ahotra el es un parametro id y Precio) y los instancia en los atributos con this 
    {
        this.id = id
        this.Nombre = Nombre
        this.Precio = Precio
    }

    //Metodos son acciones la cual podemos usarlas para accionar con los atributos instanciados por el constructor 
    //ojo esto tmb lo podemos hacer con get tmb
    public MostrarProductos() {
        console.log(this.id, this.Nombre, this.Precio)
    }
}



// Instaciamiento


const MiCarrito = new Prodcutos(1, "Pan", 200); //lo que ponemos son argumentos que le pasamos a la clase que siempre va de primera al constructor

MiCarrito.MostrarProductos()


//Esta es la forma corta...


// Declara el atributo en la clase.
// Recibe el argumento en el constructor.
// Asigna el valor automáticamente (this.id = id

class Prodcutos2 {
    //Atributos
    constructor(
        public id: number,
        public Nombre: string,
        public Precio: number,
        public Descuento: number = 0
    ) { }

    //Metodos son acciones la cual podemos usarlas para accionar con los atributos instanciados por el constructor 
    //ojo esto tmb lo podemos hacer con get tmb
    public MostrarProductos() {
        console.log(this.id, this.Nombre, this.Precio)
    }
}



// Instaciamiento


const MiCarrito2 = new Prodcutos2(2, "Pan", 200); //lo que ponemos son argumentos que le pasamos a la clase que siempre va de primera al constructor

MiCarrito2.MostrarProductos()
//Nosotros con class podemos darle fotrma a un objeto pero a la vez agregarle logica paraa accionar con cada objeto
//esta es la forma larga ...
class Prodcutos {
    //Atributos
    id;
    Nombre;
    Precio;
    Descuento = 0;
    constructor(id, Nombre, Precio) {
        this.id = id;
        this.Nombre = Nombre;
        this.Precio = Precio;
    }
    //Metodos son acciones la cual podemos usarlas para accionar con los atributos instanciados por el constructor 
    //ojo esto tmb lo podemos hacer con get tmb
    MostrarProductos() {
        console.log(this.id, this.Nombre, this.Precio);
    }
}
// Instaciamiento
const MiCarrito = new Prodcutos(1, "Pan", 200); //lo que ponemos son argumentos que le pasamos a la clase que siempre va de primera al constructor
MiCarrito.MostrarProductos();
//Esta es la forma corta...
// Declara el atributo en la clase.
// Recibe el argumento en el constructor.
// Asigna el valor automáticamente (this.id = id
class Prodcutos2 {
    id;
    Nombre;
    Precio;
    Descuento;
    //Atributos
    constructor(id, Nombre, Precio, Descuento = 0) {
        this.id = id;
        this.Nombre = Nombre;
        this.Precio = Precio;
        this.Descuento = Descuento;
    }
    //Metodos son acciones la cual podemos usarlas para accionar con los atributos instanciados por el constructor 
    //ojo esto tmb lo podemos hacer con get tmb
    MostrarProductos() {
        console.log(this.id, this.Nombre, this.Precio);
    }
}
// Instaciamiento
const MiCarrito2 = new Prodcutos2(2, "Pan", 200); //lo que ponemos son argumentos que le pasamos a la clase que siempre va de primera al constructor
MiCarrito2.MostrarProductos();
export {};
//# sourceMappingURL=class2.js.map
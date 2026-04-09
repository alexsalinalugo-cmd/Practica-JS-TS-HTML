const Contenedor = document.getElementById("Contenedor") as HTMLElement //Contenedor para mostrar el inventario
const CarritoContenedor = document.getElementById("Carrito") as HTMLElement //Contenedor para mostrar el carrito
const Total = document.getElementById("Total") as HTMLElement // Texto para mostrar total

//tipado del Array de productos
interface Productos {
    Nombre: string;
    Precio: number;
    Categoria: string;
    id: number;
}
//tipado para el carrito que tiene como herencia el tipado de Prodoctos o sea seria productos+carrito 
interface Carrito extends Productos {
    Cantidad: number;
}

//arrays de objetos con productos
const Inventario: Productos[] = [
    {
        Nombre: "Coca",
        Precio: 2000,
        Categoria: "Bebida",
        id: 1
    },
    {
        Nombre: "Jabon",
        Precio: 2500,
        Categoria: "Ar-Limpieza",
        id: 2
    },
    {
        Nombre: "Pan",
        Precio: 2800,
        Categoria: "Panificado",
        id: 3
    },
    {
        Nombre: "Pan",
        Precio: 2800,
        Categoria: "Panificado",
        id: 3
    },
    {
        Nombre: "Pan",
        Precio: 2800,
        Categoria: "Panificado",
        id: 3
    },
    {
        Nombre: "Pan",
        Precio: 2800,
        Categoria: "Panificado",
        id: 3
    }
]
//iniciamos el carrito vacio
let Carrito: Carrito[] = []
//mostramos inventario y ponemos el boton que llama y pasa a la funcion para agregar un producto al carrito
Contenedor.innerHTML = Inventario.map(Listado => (`<div class="m-2  flex flex-col justify-center items-center gap-2 border p-2 rounded-2xl"><h1>${Listado.Nombre}</h1><h1>Precio:${Listado.Precio}</h1 <h1>-${Listado.Categoria}<button onclick="AgregarCarrito(${Listado.id})" class="border p-2 rounded-2xl text-green-400 ">Comprar</button></h1></div>`)).join('');

//funcion para agregar al carrito recibe el id que se le paso y 

function AgregarCarrito(idPro: number): void {
    const ProductoElegido = Inventario.find(P => P.id === idPro)//extrae el producto con el id

    if (!ProductoElegido) return//returna si no existe

    const ProEnElCarrito = Carrito.find(P => P.id === idPro)//nos fijamos si ya habia producto en el carrito

    if (ProEnElCarrito) {
        ProEnElCarrito.Cantidad++ //si habia aumentamos cantidad
    }
    else {
        Carrito.push({ ...ProductoElegido, Cantidad: 1 }) //si no, agregamos al array carrito el producto +  cantidad
    }
    MostrarCarrito()
}
//funcion con la qque mapeamos el carrrito con el total para mostrarlo
function MostrarCarrito(): void {

    CarritoContenedor.innerHTML = Carrito.map(P => `<li class="flex flex-col items-center justify-center m-2"><h1>${P.Nombre} x ${P.Cantidad}</h1>  <h1> ${P.Precio * P.Cantidad}$</h1 <h1>Categoria:${P.Categoria}</h1  </li> <button onclick="Borrar(${P.id})" class="border p-1.5 rounded-xl">Borrar</button> `).join("")
    const TotalCompra = Carrito.reduce((acumulador, P) => acumulador + (P.Precio * P.Cantidad), 0)
    Total.innerHTML = `<h1 class="flex flex-col items-center justify-center font-black text-2xl"> Total:${TotalCompra}</h1>`
}
//funcion para borrar que usamos filter para transformar el objeto 
function Borrar(idpro: number): void {
    Carrito = Carrito.filter((p) => p.id !== idpro)
    MostrarCarrito()
}
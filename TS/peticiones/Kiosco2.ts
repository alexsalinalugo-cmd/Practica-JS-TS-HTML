// REST API REST API. "REST" es solo el estilo de usar rutas claras y métodos como GET, POST y DELETE.
const SaludoContenedor = document.getElementById("Saludo") as HTMLElement
const ContenedorProductos = document.getElementById("ContenedorProductos") as HTMLElement
const ContenedorCarrito = document.getElementById("Carrito") as HTMLElement
const TotalCantidad = document.getElementById("CarritoTC") as HTMLElement
const Contenedor = document.getElementById("Contenedor") as HTMLElement
const InputNombre = document.getElementById("InputNombre") as HTMLInputElement
const InputPecio = document.getElementById("InputPrecio") as HTMLInputElement
interface Productos {
    id: number,
    Nombre: string,
    Precio: number
}


interface Carrito {
    Productos: Productos[]
    Total: number,
    Cantidad: number
}


class ProductosSeervice {
    //sigue siendo como una funcion normal solo que aca definimos que vamos a devolver una promesa con un array
    async TraerProductos(): Promise<Productos[]> {
        const res = await fetch("http://localhost:3000/Productos")
        const data = await res.json()
        return data;
    }
    async AgregarProductos(Nombre: string, Precio: number): Promise<Productos[]> {
        const ProNuevo = {
            Nombre: Nombre,
            Precio: Precio
        }
        const res = await fetch("http://localhost:3000/AgregarPro", {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(ProNuevo)
        })
        const data = await res.json()
        return data;
    }
    async EliminarPro(id: number): Promise<Productos[]> {

        const res = await fetch(`http://localhost:3000/EliminarPro?id=${id}`, {
            method: 'DELETE',
        })

        const data = await res.json()
        return data
    }
}
class CarritoService {
    async AgregarCarrito(id: number): Promise<Carrito> {
        const res = await fetch(`http://localhost:3000/AgregarCarrito?id=${id}`, {
            method: 'POST'
        })
        const data = res.json()
        return data
    }
    async TraerCarrito(): Promise<Carrito> {
        const res = await fetch("http://localhost:3000/Carrito")
        const data = await res.json()
        return data;
    }
    async EliminarCarrito(id: number) {
        const res = await fetch(`http://localhost:3000/CarritoEliminar?id=${id}`, {
            method: 'DELETE'
        })
        const data = await res.json()
        return data

    }
}



const Inventario = new ProductosSeervice()
const Carrito = new CarritoService

function RenderizarProductos(Lista: Productos[]) {
    if (ContenedorProductos) {
        ContenedorProductos.innerHTML = Lista.map(p => `<li>${p.Nombre}-${p.Precio}<button data-accion="EliminarPro" data-id="${p.id}">Eliminar</button><button data-accion="AgregarCarrito" data-id="${p.id}">AgregarCarrito</button></li>`).join("")
    }
}
async function RenderizarCarrito(Lista: Carrito) {
    ContenedorCarrito.innerHTML = Lista.Productos.map(p => `<li class="flex flex-col justify-center items-center w-full  p-4 mb-2 font-black"> <span>Producto: ${p.Nombre} </span> <span>Precio: ${p.Precio} </span> <button data-id="${p.id}" data-accion="EliminarCarrito" class="mt-2 bg-red-700 text-white p-2 rounded ">
            Eliminar
        </button>  </li>  `).join("");

    TotalCantidad.innerHTML = ` <div class="flex flex-col justify-center items-center w-full border-t p-4 mb-2 font-black"> <p>Total: ${Lista.Total}</p><p>Items en tu compra: ${Lista.Cantidad}</p></div> `

}



async function RenderizarCarri() {
    const carri = await Carrito.TraerCarrito()
    RenderizarCarrito(carri)

}




async function RenderizarPro() {
    const Lista = await Inventario.TraerProductos()
    RenderizarProductos(Lista)
}


Contenedor.addEventListener('click', async (event) => {

    const Boton = event.target as HTMLHtmlElement
    const Accion = Boton.getAttribute("data-accion")
    const Id = Boton.getAttribute("data-id")
    switch (Accion) {
        case 'AgregarProducto':
            const Nombre = InputNombre.value.toLocaleLowerCase().trim()
            const Precio = parseFloat(InputPecio.value)
            if (Nombre && Precio) {
                await Inventario.AgregarProductos(Nombre, Precio);
                InputNombre.value = ""
                InputPecio.value = ""
                await RenderizarPro();

            }

            break;

        case 'EliminarPro':
            if (Id) {

                await Inventario.EliminarPro(parseInt(Id));

                await RenderizarPro();
            }
            break;
        case 'AgregarCarrito':
            if (Id) {
                const respuesta = await Carrito.AgregarCarrito(parseInt(Id))
                if (respuesta) { RenderizarCarrito(respuesta) }

            }
            break;
        case 'EliminarCarrito':
            if (Id) {
                const respuesta = await Carrito.EliminarCarrito(parseInt(Id))
                if (respuesta) {
                    RenderizarCarrito(respuesta)
                }

            }
            break;
    }



})







RenderizarCarri()
RenderizarPro()

// Tus servicios de Frontend (ProductosSeervice y CarritoService) ahora mismo son clases de utilidad. No guardan datos dentro de ellas, solo "saben hacer cosas"
// (ir a buscar datos al servidor). Como no necesitan guardar un estado interno, no hace falta inicializar nada.

// Dato curioso: En frameworks como Angular, usarías el constructor para "inyectar" otras herramientas, pero por ahora, vacías están perfectas.
// 1. async (El aviso)
// Es una etiqueta que le ponés a la función para decirle a JavaScript: "Ojo, esta función no es instantánea, va a tener esperas adentro".

// Dato clave: Toda función async devuelve, por defecto, una Promesa.

// 2. await (La pausa)
// Es el freno de mano. Le dice a la ejecución: "Frená acá y no sigas a la línea de abajo hasta que el servidor me conteste". Sin el await, JS sigue de largo y tu variable de datos quedaría
// vacía porque el servidor todavía no mandó nada.

// 3. try y catch (El paracaídas)
// En pocas palabras, es manejo de errores.

// try (Intentar): Metés adentro el código que "podría fallar" (como el fetch). Es como decir: "Intentá hacer esto...".

// catch (Atrapar): Si algo sale mal en el try (se cortó el internet, el servidor explotó, la URL está mal), el código salta inmediatamente al catch. Es el plan B para que la aplicación no se cierre o se tilde.
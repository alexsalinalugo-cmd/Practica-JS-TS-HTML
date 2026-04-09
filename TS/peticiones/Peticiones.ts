const Lista = document.getElementById("Lista") as HTMLElement

const SaludoContenedor = document.getElementById("Saludo") as HTMLElement

const ContenedorAcciones = document.getElementById("Contenedor") as HTMLElement
const InputNombre = document.getElementById("AgregarNomInput") as HTMLInputElement
const InputPrecio = document.getElementById("AgregarPrecio") as HTMLInputElement
const ContenedorCarrito = document.getElementById("Carrito") as HTMLElement
const TotalCantidad = document.getElementById("CarritoTC") as HTMLElement
interface Productos {
    id: number,
    Nombre: string,
    Precio: number
}
interface Carrito {
    Productos: Productos[];
    Total: number,
    Cantidad: number
}

async function Saludo() {
    try {
        const Respuesta = await fetch("http://localhost:3000/Saludo") //req 
        const Data = await Respuesta.json()// res convertida a objeto js

        SaludoContenedor.innerHTML = `${Data.Mensaje}`
    }
    catch (error) {
        console.error('Error en la petición:', error);
    }
}

async function Productos() {
    try {
        const Respuesta = await fetch("http://localhost:3000/Productos")
        const Data: Productos[] = await Respuesta.json()

        Lista.innerHTML = Data.map(P => `
    <li class="flex flex-col justify-center items-center w-full border-b p-4 mb-2 font-black">
        <span>${P.Nombre} </span> <span>$${P.Precio}</span>
        <button data-id="${P.id}" data-accion="Eliminar" class="mt-2 bg-red-500 text-white p-2 rounded">
            Eliminar
        </button> 
        <button data-id="${P.id}" data-accion="Carrito" class="mt-2 bg-green-700 text-white p-2 rounded ">
            Agregar Carrito
        </button>
    </li>
`).join("")

    }
    catch (error) {
        console.error('Error en la petición:', error);
    }
}

async function AgregarProductos(Nombre: string, Precio: number) {
    const ProNuevo = {
        Nombre: Nombre,
        Precio: Precio
    }
    try {
        const Peticion = await fetch("http://localhost:3000/AgregarPro", {
            method: 'POST',
            headers: { 'content-Type': 'application/json' },
            body: JSON.stringify(ProNuevo)
        })
        if (Peticion.ok) {
            const Respuesta = await Peticion.json();
            console.log(`respuesta del servidor ${Respuesta}`)
        }
    }
    catch (error) {
        console.error("erorr", error)
    }
}

async function Eliminar(id: string | null) {
    if (!id) { return }
    try {
        //         Query String: Es toda la parte de la URL que va después del signo de interrogación ? [1, 2].
        // Query Params (Parámetros): Son los pares de "nombre=valor" (en tu caso id=${id}) [4, 5].
        // Interpolación de Strings: Al usar las comillas invertidas (backticks `) y el símbolo ${}, estás haciendo una "interpolación", 
        // que es la técnica para meter una variable dentro de un texto en JavaScript [3].
        // DELETE /EliminarPro?id=15 HTTP/1.1 asi se ve una cabezera que es un strings x eso el id va en stings tmb 
        const Peticion = await fetch(`http://localhost:3000/EliminarPro?id=${id}`, {
            method: 'DELETE',
        })
        if (Peticion.ok) {
            const Respuesta = await Peticion.json();
            console.log(`respuesta del servidor ${Respuesta}`)
            Productos()
        }
    }
    catch (error) {
        console.error("erorr", error)
    }
}

async function AgregarCarrito(id: string | null) {
    if (!id) { return }
    try {

        const Peticion = await fetch(`http://localhost:3000/AgregarCarrito?id=${id}`, {
            method: 'POST',
        })

        if (Peticion.ok) {
            const ProductosCarrito: Carrito = await Peticion.json();
            MostrarCarrito(ProductosCarrito)

        }
    }
    catch (error) {
        console.error("erorr", error)
    }
}

function MostrarCarrito(ProductosCarrito: Carrito) {
    ContenedorCarrito.innerHTML = ProductosCarrito.Productos.map(p => `<li class="flex flex-col justify-center items-center w-full  p-4 mb-2 font-black"> <span>Producto: ${p.Nombre} </span> <span>Precio: ${p.Precio} </span> <button data-id="${p.id}" data-accion="EliminarCarrito" class="mt-2 bg-red-700 text-white p-2 rounded ">
            Eliminar
        </button>  </li>  `).join("");
    TotalCantidad.innerHTML = ` <div class="flex flex-col justify-center items-center w-full border-t p-4 mb-2 font-black"> <p>Total: ${ProductosCarrito.Total}</p><p>Items en tu compra: ${ProductosCarrito.Cantidad}</p></div> `
}




async function EliminarCarrito(id: string | null) {
    if (!id) { return }
    try {
        //         Query String: Es toda la parte de la URL que va después del signo de interrogación ? [1, 2].
        // Query Params (Parámetros): Son los pares de "nombre=valor" (en tu caso id=${id}) [4, 5].
        // Interpolación de Strings: Al usar las comillas invertidas (backticks `) y el símbolo ${}, estás haciendo una "interpolación", 
        // que es la técnica para meter una variable dentro de un texto en JavaScript [3].
        // DELETE /EliminarPro?id=15 HTTP/1.1 asi se ve una cabezera que es un strings x eso el id va en stings tmb 
        const Peticion = await fetch(`http://localhost:3000/CarritoEliminar?id=${id}`, {
            method: 'DELETE',
        })
        if (Peticion.ok) {
            const ProductosCarrito = await Peticion.json();
            MostrarCarrito(ProductosCarrito)

        }
    }
    catch (error) {
        console.error("erorr", error)
    }
}


ContenedorAcciones.addEventListener('click', (e) => {
    const ProductoNuevoNombre = InputNombre.value.toLowerCase().trim()
    const ProductoNuevoPrecio = parseFloat(InputPrecio.value);
    const Boton = e.target as HTMLButtonElement
    const accion = Boton.getAttribute("data-accion")
    const Id = Boton.getAttribute("data-id")
    if (accion === "Agregar") {
        if (ProductoNuevoNombre && ProductoNuevoPrecio) {

            AgregarProductos(ProductoNuevoNombre, ProductoNuevoPrecio)
            InputNombre.value = ""
            InputPrecio.value = ""
            Productos()
        }
    }
    else if (accion === "Eliminar") {
        Eliminar(Id)

    }
    else if (accion === "Carrito") {
        AgregarCarrito(Id)

    }
    else if (accion === "EliminarCarrito") {
        EliminarCarrito(Id)
    }

})





Productos()

Saludo()
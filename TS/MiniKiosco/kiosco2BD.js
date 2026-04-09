const ContenedorPro = document.getElementById("Contenedor"); //Contenedor para mostrar el inventario
const ContenedorPirncipal = document.getElementById("ContenedorPrincipal");
const Mensaje = document.getElementById("mensaje");
const CarritoContenedor = document.getElementById("Carrito"); //Contenedor para mostrar el carrito
const TotalContenedor = document.getElementById("Total"); // Texto para mostrar total
let InputNombre = document.getElementById("Nombre"); // Texto para mostrar total
let InputCosto = document.getElementById("PrecioCosto"); // Texto para mostrar total
let InputVenta = document.getElementById("PrecioVenta"); // Texto para mostrar total
let InputStock = document.getElementById("Stock"); // Texto para mostrar total
let InputQR = document.getElementById("InputQR");
let InputCategoria = document.getElementById("Categoria");
let InputProveedor = document.getElementById("Proveedor");
const scaner = new Html5QrcodeScanner("lector-qr", {
    fps: 10,
    qrbox: 250,
});
function onScanSuccess(decodedText, decodedResult) {
    console.log(`Código escaneado: ${decodedText}`);
    InputQR.value = decodedText; // Lo ponemos en el input para enviarlo luego
    // No limpies el escáner si quieres seguir escaneando más productos
    // Html5QrcodeScanner.clear();
}
// 3. Definimos qué hacer si hay un error de escaneo (opcional, suele haber muchos falsos negativos por segundo)
function onScanError(errorMessage) {
    // parse error, ideally ignore it.
}
let carrito = [];
class ProductosService {
    async ObtenerProductos() {
        const res = await fetch("http://localhost:3000/Productos");
        const data = await res.json();
        return data;
    }
    async AgregarProducto(Nombre, PrecioCosto, PrecioVenta, Stock, qr_code, Categoria, Proveedor) {
        const ProductoNuevo = {
            nombre: Nombre,
            precio_costo: PrecioCosto,
            precio_venta: PrecioVenta,
            stock: Stock,
            qr_code: qr_code,
            categoria: Categoria,
            proveedor: Proveedor,
        };
        const res = await fetch("http://localhost:3000/AgregarPro", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(ProductoNuevo),
        });
        if (res.ok) {
            const data = res.json();
            console.log(data);
            Productos();
        }
    }
}
class CarritoService {
    async FinalizarCompra(Cuerpo) {
        if (Cuerpo.length === 0) {
            return alert("El carrito esta vacio");
        }
        const Datos = {
            Productos: Cuerpo.map((p) => ({
                id: p.id,
                cantidad: p.cantidad,
            })),
        };
        const res = await fetch("http://localhost:3000/FinalizarCompra", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(Datos),
        });
        if (res.ok) {
            const data = await res.json();
            alert("Venta Realizada con exito");
            carrito = [];
            if (Mensaje) {
                Mensaje.innerHTML = `Venta finalizada. Total: $${data.total}`;
            }
            RenderizarCarrito();
            Productos();
        }
    }
}
const Inventario = new ProductosService();
const Carrito = new CarritoService();
function RenderizarPro(Lista) {
    if (ContenedorPro) {
        ContenedorPro.innerHTML = Lista.map((p) => `<li class="flex flex-col justify-center items-center"><span>Nombre:${p.nombre}</span><span>Precio:${p.precio_venta}</span><span> Stock:${p.stock}</span><span>Categoria:${p.nombre_categoria}</span><span>Proveedor:${p.nombre_proveedor}</span><span>Qr:${p.qr_code}</span> </span><button data-id="${p.id}" data-accion="AgregarCarrito" data-name="${p.nombre}" data-precio="${p.precio_venta} " >+</button></li>`).join("");
    }
}
function RenderizarCarrito() {
    CarritoContenedor.innerHTML = carrito
        .map((p) => `<li class="flex flex-col justify-center items-center"><span>Nombre:${p.nombre}</span> <span> Monto:${p.precio * p.cantidad}</span> </li>`)
        .join("");
    const Total = carrito.reduce((ac, p) => ac + p.precio * p.cantidad, 0);
    TotalContenedor.innerHTML = `<h1 class=" font-black flex justify-center items-center">${Total}</h1>`;
}
async function Productos() {
    const Lista = await Inventario.ObtenerProductos();
    RenderizarPro(Lista);
}
function ArmarCarrito(id, nombre, precio) {
    const ProEnElCarrito = carrito.find((p) => p.id === id);
    if (ProEnElCarrito) {
        ProEnElCarrito.cantidad++;
    }
    else {
        const producto = {
            id: id,
            nombre: nombre,
            precio: precio,
            cantidad: 1,
        };
        carrito.push(producto);
    }
    RenderizarCarrito();
}
ContenedorPirncipal.addEventListener("click", (e) => {
    const Boton = e.target;
    const Accion = Boton.getAttribute("data-accion");
    const Id = Boton.getAttribute("data-id");
    if (Accion === "AgregarPro") {
        const Nombre = InputNombre.value.toLocaleLowerCase().trim();
        const PrecioCosto = parseFloat(InputCosto.value);
        const PrecioVenta = parseFloat(InputVenta.value);
        const Stock = parseFloat(InputStock.value);
        const Qr = InputQR.value;
        const Categoria = InputCategoria.value.toLocaleLowerCase().trim();
        const Proveedor = InputProveedor.value.toLocaleLowerCase().trim();
        if (Nombre && PrecioCosto && PrecioVenta && Stock) {
            Inventario.AgregarProducto(Nombre, PrecioCosto, PrecioVenta, Stock, Qr, Categoria, Proveedor);
            InputNombre.value = "";
            InputCosto.value = "";
            InputVenta.value = "";
            InputStock.value = "";
            InputQR.value = "";
            InputCategoria.value = "";
            InputProveedor.value = "";
        }
    }
    else if (Accion === "FinalizarCompra") {
        Carrito.FinalizarCompra(carrito);
    }
    else if (Accion === "AgregarCarrito") {
        const nombre = Boton.getAttribute("data-name");
        const Precio = Boton.getAttribute("data-precio");
        const id = parseInt(Id);
        ArmarCarrito(id, nombre, Precio);
    }
    else if (Accion === "Camera") {
        scaner.render(onScanSuccess, onScanError);
    }
});
Productos();
export {};
//# sourceMappingURL=kiosco2BD.js.map
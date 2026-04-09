/*
Tu misión:
Crea una tabla en HTML con encabezados (Nombre, Precio, Categoría).
Usa un <input> para buscar por nombre (como ya lo hiciste).
Pista Pro: En el .map(), en lugar de crear un <li>, vas a crear un string que represente una fila de tabla:
`<tr><td>${p.nombre}</td><td>${p.precio}</td></tr>`.
Extra (Si te sientes valiente): Que solo se muestren los productos que cuesten más de 100 dólares.
 */
//Usamos map para recorrer el array y mostrarlo en la tabla, con un filtro para mostrar solo los productos que cuesten mas de 1000 pesos
//  y despues filtramos por el input

//input 
const Buscador = document.getElementById("Buscador");
//tabla
const Tabla = document.getElementById("Tabla");

//productos objetos
const Productos = [
    { Id: 1, Nombre: 'Coca', Precio: 800, Categoria: 'Bebidas' },
    { Id: 2, Nombre: 'Poet', Precio: 2500, Categoria: 'Limpieza' },
    { Id: 3, Nombre: 'Trapo', Precio: 2000, Categoria: 'Limpieza' },
    { Id: 4, Nombre: 'Perfume', Precio: 1500, Categoria: 'Perfumeria' },
    { Id: 5, Nombre: 'Alicante', Precio: 900, Categoria: 'Aderezo' }
];

//funcion que mapea para mostrar en la tabla
function MapearTabla(Listado) {
    Tabla.innerHTML = Listado.map(Listado => (`<tr><td>${Listado.Nombre}</td><td>${Listado.Precio}</td><td>${Listado.Categoria}</td></tr>`)).join('');
}

//escuchamos al input 
Buscador.addEventListener('input', (event) => {
    const Busqueda = event.target.value.toLowerCase();

    //filtramos x precio y nombre
    const ProductosFiltrados = Productos.filter(Producto => {

        const FiltroPrecio = Producto.Precio > 1000;
        const FiltroNombre = Producto.Nombre.toLowerCase().includes(Busqueda);//includes siempre con filter
        //si es true && true devuelve true 
        return FiltroPrecio && FiltroNombre
    }
    );


    //pasamos eel filtro ala funcion aca ya estan filtrados
    MapearTabla(ProductosFiltrados);
})

//mostramos los productos
MapearTabla(Productos);



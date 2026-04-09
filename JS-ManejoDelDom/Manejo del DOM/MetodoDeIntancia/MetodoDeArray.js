const Mape = document.getElementById('listaMap');
const find = document.getElementById('find')
const MostrarNum = document.getElementById('MostrarNum');
const MostrarTotalPro = document.getElementById('MostrarTotalPro');

const productos = [
    { id: 1, nombre: 'Camisa', precio: 20 },
    { id: 2, nombre: 'Pantalon', precio: 40 }
];

const numeros = [5, 1, 8];


Mape.innerHTML = productos.map(p => `<li> ${p.nombre}, ${p.precio}</li>`).join("");

productos.forEach(p => console.log(p.nombre));//recorre y interactua con cada elemnento de u n array


const idEncontrado = productos.find(p => p.id === 1);
find.textContent = `El producto encontrado es: ${idEncontrado.nombre}, ${idEncontrado.precio}`;


MostrarNum.textContent = numeros.sort();


const total = productos.reduce((acumulador, producto) => acumulador + producto.precio, 0);
//Acumulador con valor inicial 0, producto es la variable con la que recorre y acciona y lo suma al acomulador
MostrarTotalPro.textContent = `El total de los productos es: ${total}`;

/*
Estos son los "hermanos" de .filter(). Son los más usados en React y aplicaciones modernas.

.map(): Transforma cada elemento de la lista (como hiciste para crear los <li>). este transforma una lista nueva

.forEach(): Simplemente recorre la lista (como un bucle for pero más moderno). y puede interactuar y mostraar

.find(): Busca un solo elemento específico.  Solo lee no crea uno nuevo

.sort(): Ordena la lista (por ejemplo, de la A a la Z).

.reduce(): Sirve para acumular valores (por ejemplo, sumar todos los precios de un carrito).
-filter():sirvee para filtrar y transforma una lista nueva

*/

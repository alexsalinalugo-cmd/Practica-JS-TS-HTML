//Es la base para buscadores, filtros de categorías en tiendas online y gestión de tareas.

const Contenedor = document.getElementById("Contenedor");

const Lista = [100, 20, 300, 40, 500, 60, 700, 80, 900, 1000];//array
//Aca filtramos de la lista precios maypr a 100
const Filtrados = Lista.filter(precio => precio > 100);

//esto es un objeto
const Personal = [
    { nombre: 'Alex', activo: true },
    { nombre: 'sushi', activo: false },
    { nombre: 'riki', activo: true }
]

//filtramos usuarios activos
const FiltrarActivos = Personal.filter(Usuario => Usuario.activo === true);
//.map(): Recorre el array y crea uno nuevo. En este caso, le dijimos: "De cada
//  objeto usuario, solo dame su nombre". Pasamos de tener objetos a tener solo textos: ['Alex', 'riki'].ç
//.join(", "): Los arrays en el DOM se ven pegados por comas. .join te permite elegir qué poner entre cada elemento 
// (un guion, una coma y espacio, etc.).

const Activos = FiltrarActivos.map(Usuario => Usuario.nombre).join(",");

Contenedor.innerHTML = `<div>Precios De La Lista${Filtrados}</div> <div>Personal Activos${Activos}</div>`;
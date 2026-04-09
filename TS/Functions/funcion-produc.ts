interface Productos {
    Nombre: string;
    Precio: number;
    Cantidad: number;

}
const ListaProductos: Productos[] = [
    {
        Nombre: "Coca",
        Precio: 2000,
        Cantidad: 20
    },
    {
        Nombre: "Jabon",
        Precio: 2500,
        Cantidad: 10
    },
    {
        Nombre: "Pan",
        Precio: 2800,
        Cantidad: 5
    }
]

function CalcularCompra(ListaProductos: Productos[], descuento: number): number {
    let Total = 0

    ListaProductos.forEach(P => Total = Total + (P.Cantidad * P.Precio))
    Total = Total - Total * descuento / 100

    return Total
}






const descuento = 20
const Resultado = CalcularCompra(ListaProductos, descuento)
console.log(Resultado)
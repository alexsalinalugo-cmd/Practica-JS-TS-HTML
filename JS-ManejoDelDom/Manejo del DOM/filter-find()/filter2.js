const Lista = ['Lucas', 'Marcos', 'Lucía', 'Marta']; //array

const Buscador = document.getElementById("Buscador");
const MostrarLista = document.getElementById("MostrarLista");

//funcion que mapea los usuarios/nombres
function Dlista(Nombres)//parametros pasados pueden ser ejemeplo la lista para verla al inicio y despues lo parametros
//de busqueda que los pasada filtrados
{
    MostrarLista.innerHTML = Nombres.map(Nombre => `<li>${Nombre}</li>`).join('');
}
//aca escuchamos el input 
Buscador.addEventListener('input', (event) => {
    const Busqueda = event.target.value.toLowerCase();
    //   filtramos en la lista lo escrito en el input para despues pasarle a la funcion que lo mapea .include motor grafico que devuelve el primer
    // resultado
    const Filtrados = Lista.filter(Usuario => Usuario.toLowerCase().includes(Busqueda)
    );

    Dlista(Filtrados);

})
Dlista(Lista);
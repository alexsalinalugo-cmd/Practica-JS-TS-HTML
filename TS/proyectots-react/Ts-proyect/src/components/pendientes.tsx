import { useState } from "react"
import { ListasTareas } from "./ListasTareas"

export const Pendientes = () => {

    const [Tarea, setNuevaTarea] = useState<string>("")
    const [ListaTareas, setListaTareas] = useState<string[]>([])
    const EnviarTarea = () => {
        if (Tarea.trim() === "") return
        setListaTareas(TareasAnteriores => [...TareasAnteriores, Tarea])
        setNuevaTarea("");

    }
    const BorrarTarea = (index: number) => {
        setListaTareas(Tareas => Tareas.filter((_, i) => i !== index))

    }



    return (<div>
        <h1>LIsta de Tareas</h1>
        <div>
            <input type="text" value={Tarea} onChange={(e) => setNuevaTarea(e.target.value)} />
            <button onClick={EnviarTarea}>Agregar Tarea</button>
        </div>
        <ListasTareas listaTareas={ListaTareas} borrarTarea={BorrarTarea}></ListasTareas>
    </div>
    )
}

// Tarea (El Nieto): Solo dice "¡Hicieron clic!". No sabe qué número de tarea es en la lista global, solo sabe que su propio botón fue presionado.
// Por eso su función es () => void (sin datos).

// ListaTareas (El Padre): Como él es quien hizo el .map, él sí sabe que esa tarea específica era la número 3. Entonces,
// cuando escucha el grito del nieto, captura ese 3 y lo manda hacia arriba.

// Pendientes (El Abuelo): Recibe el 3 y dice: "Ok, filtren el array y saquen al que esté en la posición 3".
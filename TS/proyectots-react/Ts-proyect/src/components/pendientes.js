import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ListasTareas } from "./ListasTareas";
export const Pendientes = () => {
    const [Tarea, setNuevaTarea] = useState("");
    const [ListaTareas, setListaTareas] = useState([]);
    const EnviarTarea = () => {
        if (Tarea.trim() === "")
            return;
        setListaTareas(TareasAnteriores => [...TareasAnteriores, Tarea]);
        setNuevaTarea("");
    };
    const BorrarTarea = (index) => {
        setListaTareas(Tareas => Tareas.filter((_, i) => i !== index));
    };
    return (_jsxs("div", { children: [_jsx("h1", { children: "LIsta de Tareas" }), _jsxs("div", { children: [_jsx("input", { type: "text", value: Tarea, onChange: (e) => setNuevaTarea(e.target.value) }), _jsx("button", { onClick: EnviarTarea, children: "Agregar Tarea" })] }), _jsx(ListasTareas, { listaTareas: ListaTareas, borrarTarea: BorrarTarea })] }));
};
//# sourceMappingURL=pendientes.js.map
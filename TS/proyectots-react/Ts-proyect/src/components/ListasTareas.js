import { jsx as _jsx } from "react/jsx-runtime";
import { Tarea } from "./Tarea";
export const ListasTareas = ({ listaTareas, borrarTarea }) => {
    return (_jsx("div", { className: "tasklist", children: listaTareas.map((tarea, index) => (_jsx(Tarea, { tarea: tarea, borrarTarea: () => borrarTarea(index) }, index))) }));
};
//# sourceMappingURL=ListasTareas.js.map
const Equipo1 = document.getElementById("Equipo1");
const Equipo2 = document.getElementById("Equipo2");
const EquipoG = document.getElementById("EquipoG");
const JugadorFav = document.getElementById("JugadorFav");
function FinPartido(E1, E2, Jf) {
    let motivo = "";
    if (Jf === "messi") {
        motivo = "xq juega messi";
    }
    if (E1 > E2)
        return `argentina gano ${motivo}`;
    if (E1 < E2)
        return "brasil gano";
    return "Empaate";
}
const Goles = () => {
    const gol1 = Number(Equipo1.value) || 0;
    const gol2 = Number(Equipo2.value) || 0;
    const Jf = String(JugadorFav.value.toLowerCase());
    const mensaje = FinPartido(gol1, gol2, Jf);
    if (EquipoG) {
        EquipoG.textContent = mensaje;
    }
};
if (Equipo1 && Equipo2) {
    Equipo1.addEventListener("input", Goles);
    Equipo2.addEventListener("input", Goles);
    JugadorFav.addEventListener("Input", Goles);
}
export {};
//# sourceMappingURL=UnPocoDTodo.js.map
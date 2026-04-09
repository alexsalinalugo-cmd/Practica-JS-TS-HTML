//interface es distinto a type porque es mas estricto en el tipado el tmb le da la forma a un objeto pero mas estrictamente en 
//como da la forma al objeto lo usamos bastante en las respuestas de los servidores al igual que type 
//pero type es un caso especial mas flexible
//Usa interface para casi todo lo que sea "la forma de un objeto" (como las respuestas de tu FastAPI). Es el estándar de la industria.
let programador1 = {
    Nombre: "Alex",
    apellido: "Salina",
    LeGustaElAnime: true,
    cualidades: ["Inteligente", "Responsable", "etc"]
};
let programador2 = {
    Nombre: "waly",
    LeGustaElAnime: false,
    cualidades: ["burro", "irresponsable", "etc"]
};
let programador3 = {
    Nombre: "mauro",
    LeGustaElAnime: true,
    cualidades: ["Inteligente", "Responsable", "vago"]
};
function EnviarCurriculum(Programador) {
    console.log(`Nombre Pro:${Programador.Nombre}`);
}
EnviarCurriculum(programador1);
export {};
//# sourceMappingURL=interface.js.map
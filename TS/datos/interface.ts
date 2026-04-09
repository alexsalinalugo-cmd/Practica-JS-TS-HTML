//interface es distinto a type porque es mas estricto en el tipado el tmb le da la forma a un objeto pero mas estrictamente en 
//como da la forma al objeto lo usamos bastante en las respuestas de los servidores al igual que type 
//pero type es un caso especial mas flexible
//Usa interface para casi todo lo que sea "la forma de un objeto" (como las respuestas de tu FastAPI). Es el estándar de la industria.


interface Programador {
    Nombre: string,
    LeGustaElAnime: boolean | null,//cosn type podemos definir si el dato puede ser el tipo de dato que quieras null o boolean este casp
    cualidades: string[],
    //si ponemos ? hace que sea opcional el dato
    apellido?: string
}


let programador1: Programador = {
    Nombre: "Alex",
    apellido: "Salina",
    LeGustaElAnime: true,
    cualidades: ["Inteligente", "Responsable", "etc"]

}

let programador2: Programador = {
    Nombre: "waly",
    LeGustaElAnime: false,
    cualidades: ["burro", "irresponsable", "etc"]

}

let programador3: Programador = {
    Nombre: "mauro",
    LeGustaElAnime: true,
    cualidades: ["Inteligente", "Responsable", "vago"]
}

function EnviarCurriculum(Programador: Programador) {
    console.log(`Nombre Pro:${Programador.Nombre}`);

}
EnviarCurriculum(programador1);
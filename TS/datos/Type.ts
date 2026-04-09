//Se usa para tipar algun objeto es como interface pero mas flexible xq podes poner apodos a una sola variable que
//con interface no se puede ¿Es una variable que puede tener 3 valores fijos? → Type.
//Usa type cuando necesites algo que una interfaz no puede hacer (como el ejemplo de Estado = "A" | "B").


type Programador = {
    Nombre: string,
    LeGustaElAnime: boolean | null,//cosn type podemos definir si el dato puede ser el tipo de dato que quieras null o boolean este casp
    cualidades: string[],
    //si ponemos ? hace que sea opcional el dato
    apellido?: string
}


let programador1: Programador = {
    Nombre: "Alex",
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
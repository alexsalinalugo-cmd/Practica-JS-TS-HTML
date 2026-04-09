const Resu = document.getElementById("div3");

const bool1: boolean = true;
const bool2: boolean = false;


Resu ? Resu.textContent = `El primer bool es la${bool1} y el segundo es la ${bool2}` : console.log("no se encomntro el elemento del doom con ese id")
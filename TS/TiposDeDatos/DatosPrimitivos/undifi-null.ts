const resu = document.getElementById("div3");


let variundifinded: undefined;
let varnull: null;

variundifinded = undefined;
varnull = null;


resu ? resu.textContent = `variable undifinida${variundifinded} y la variable${varnull}` : console.log("no hay elemento del dom con tal id")
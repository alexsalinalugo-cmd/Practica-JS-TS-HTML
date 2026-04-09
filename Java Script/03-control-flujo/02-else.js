/*if (condicion){

    expresion

    
}
    */

let edad=prompt("ingrese su edad");
if(edad>=18 && edad<59){
    console.log("puede ingresar");
}
else if (edad>60 && edad<100){

console.log('y usted señor de edad:',edad,'tiene un descuento');

}
else {
    console.log('no puede ingresar señorito :v');
}

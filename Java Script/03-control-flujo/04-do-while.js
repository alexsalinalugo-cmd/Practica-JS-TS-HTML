let i=prompt("ingrese un numero(0 para salir)");


// do {bloque de codigo} while (condicion) primero se ejecuta el bloque de codigo y despues se evalua la condicion
do {

if (i%2==0){
    console.log("numero par:",i)
}
else{
    console.log("numero impar:",i)
}

i=prompt("ingrese un numero(2 para salir)");

}while (i>0)

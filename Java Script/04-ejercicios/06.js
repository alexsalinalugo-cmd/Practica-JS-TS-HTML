let array=[2,5,7,15,-5,-100,55]

function mayormenor(arr){
// aca iniciamos con el primero 
    let contadorp=0
    let contadorn=0
    
   // - for...of es una forma moderna y elegante de recorrer arrays.
   // No te da el índice (como 0, 1, 2), sino directamente el valor.
 // aca esta leyendo elemento x elemento 
    for(numero of arr){
   if(numero>=0){
    contadorp++;
   }
    else{
        contadorn++;
    }
}
return [contadorp,contadorn];
}
let numeros=mayormenor(array);
console.log(numeros);

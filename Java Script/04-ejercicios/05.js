let array=[2,5,7,15,-5,-100,55]
function mayormenor(arr){
// aca iniciamos con el primero 
    let menor=arr[0];
    let mayor=arr[0];

   // - for...of es una forma moderna y elegante de recorrer arrays.
   // No te da el índice (como 0, 1, 2), sino directamente el valor.
 // aca esta leyendo elemento x elemento 
    for(numero of arr){
        //recorre uno x uno y dependiendo si es menor actualiza el menor y sigue recorriendo el array y guaardando en la
        //variable menor dependiendo si menor que al anterior
        //y se aplica la misma logica para mayor
      menor=menor<numero?menor:numero
      mayor=mayor>numero?mayor:numero
    }
    return [mayor,menor];

}
let numeros=mayormenor(array);
console.log(numeros);

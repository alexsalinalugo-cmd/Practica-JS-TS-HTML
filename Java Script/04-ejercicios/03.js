

function lista (arr,idx ){
 if(idx<=0 ||arr.length<=idx){

    return(" el elemento no existe ")
 }

 return arr[idx];

}
let resultado=lista([1,2],6)

console.log(resultado)
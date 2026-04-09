//short circuit

/*falso:
false
0
''
null
undifined
NaN
*/

let nombre='alex';
let username=nombre||'anonimo';
console.log(username);


function fn1(){

console.log('soy funcion 1')
return false;

}

function fn2() {

console.log('soy funcion 2')
return true;

}

let funciones=fn1()&& fn2();









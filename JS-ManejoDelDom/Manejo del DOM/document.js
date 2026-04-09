//MANIPULACION DEL DOM(DOCUMENT OBJECT MODEL) es una web api para modificar el contenido, estructura 
// y estilo de un documento HTML de manera dinámica utilizando JavaScript.
//Seleccionar elementos del DOM
console.log(document)//Documento HTML completo
document.head//Elemento <head>
document.title = "Ejercicio 1 - Manipulación del DOM"//Cambiar el título del documento
document.header//Elemento <header>
document.body//Elemento <body> 
document.footer//Elemento <footer>
document.getElementsByTagName("div")//Seleccionar elementos por su etiqueta
document.getElementById("miElemento")//Seleccionar un elemento por su ID
document.getElementsByClassName("miClase")//Seleccionar elementos por su clase
document.querySelector(".miClase")//Seleccionar el primer elemento que coincida con el selector CSS
document.querySelectorAll("p")//Seleccionar todos los elementos que coincidan con el selector CSS

document.getElementById("tituloh1").textContent = "Hola mundo desde JavaScript"//Cambiar el texto de un elemento

//Pusimos un elemento con id a una variable para luego modificaar con innerHTML el contenido HTML de ese elemento, esto es una forma de modificar el DOM
const body = document.getElementById("Body")//Seleccionar x ejemplo una etiquetqa x su id y guardarla en variable 

body.innerHTML = "<div>esto es un parrafo con inner</div>"//Cambiar el contenido HTML de un elemento
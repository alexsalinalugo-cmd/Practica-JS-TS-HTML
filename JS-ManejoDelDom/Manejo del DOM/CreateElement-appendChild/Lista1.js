const Lista = document.getElementById("MiLista");//agarramos la lista 
const NuevoItem = document.createElement("li");// createElemnt crea un elemnto con la etiqueta li

NuevoItem.textContent = "Numero1";// le agregamos contenido

Lista.appendChild(NuevoItem);//appendChild agrega lo nuevo para la lista 
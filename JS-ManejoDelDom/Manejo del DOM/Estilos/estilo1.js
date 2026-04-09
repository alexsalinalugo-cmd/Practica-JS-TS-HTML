//Gemini ha dicho
//¡Excelente pregunta! Manipular el estilo desde JavaScript es como tener el control remoto del diseño de tu página. Básicamente, existen dos grandes caminos: gestionar las clases de CSS (recomendado) o tocar el estilo directo (estilos en línea).

//Aquí tienes el desglose completo de las herramientas que tienes a tu disposición:

//1. El objeto classList (La forma "Limpia")
//Es la mejor manera de trabajar porque mantienes el diseño en el archivo CSS y el comportamiento en JS. Ya conoces algunos, pero aquí están todos los métodos:

//.add('clase'): Añade una o más clases. Si la clase ya existe, no hace nada.

//Uso: elemento.classList.add('bg-red-500', 'p-4');

//.remove('clase'): Quita una o más clases.

//Uso: elemento.classList.remove('opacity-0');

//.toggle('clase'): El interruptor. Si la tiene la quita, si no la tiene la pone.

//Uso: elemento.classList.toggle('hidden');

//.contains('clase'): No cambia nada, solo pregunta. Devuelve true o false. Es superútil para hacer condiciones.

//Uso: if (elemento.classList.contains('active')) { ... }

//.replace('vieja', 'nueva'): Cambia una clase por otra en un solo paso.

//Uso: elemento.classList.replace('text-blue-500', 'text-red-500');
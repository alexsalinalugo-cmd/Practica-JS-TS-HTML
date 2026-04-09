const div2 = document.getElementById("div2");

//numeros enterors
const NumeroUno: number = 20;
const NumeroDos: number = 30;


//Notacion exponencial
const Expo1: number = 2.5e3; // 2.5*10 elevado a las 3

//Notacion exponencia negativa
const Expo2: number = 1.5e-2; // 1.5*10 elevado a la menos 2




//hexadecimales base(16) utilizando el prefijo "ox"
const hexa: number = 0xA;

//octales base(8) utilizando el prefijo "0o"
const octa: number = 0o12;

//binarios base(2) utilizando el prefijo "0b"
const binario: number = 0b1010;

const resultado: string = `numero1${NumeroUno} y numero2${NumeroDos} y expo1${Expo1} y exponegativo${Expo2} y hexa${hexa} y octa ${octa} y binario${binario}`




if (div2) { div2.textContent = resultado }
else { console.log("no hay elemento del dom llamado div2"); }
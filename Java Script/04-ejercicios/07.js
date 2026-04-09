function Calculadora(precio, impuesto) {
  let precioImpuesto = precio + precio * impuesto;
  return {
    "precio:": precio,
    "impuesto ": impuesto,
    "precio con impuesto": precioImpuesto,
  };
}
let producto = Calculadora(19.9, 0.15);
console.log(producto);

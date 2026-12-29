// Muestra un valor en pesos. Ejemplo: 65000 -> $ 65.000
export function dinero(valor) {
  return '$ ' + valor.toLocaleString('es-CO');
}

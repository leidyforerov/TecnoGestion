// Peticiones a la API REST del backend.
const API = 'http://localhost:3000/api';

async function pedir(ruta, metodo, datos) {
  const opciones = { method: metodo };
  if (datos) {
    opciones.headers = { 'Content-Type': 'application/json' };
    opciones.body = JSON.stringify(datos);
  }
  let respuesta;
  try {
    respuesta = await fetch(API + ruta, opciones);
  } catch {
    throw new Error('No hay conexión con el servidor. Verifica que el backend esté encendido.');
  }
  const resultado = await respuesta.json();
  if (!respuesta.ok) throw new Error(resultado.error);
  return resultado;
}

export const listarProductos = () => pedir('/productos', 'GET');
export const crearProducto = datos => pedir('/productos', 'POST', datos);
export const actualizarProducto = (id, datos) => pedir('/productos/' + id, 'PUT', datos);
export const eliminarProducto = id => pedir('/productos/' + id, 'DELETE');

export const listarCategorias = () => pedir('/categorias', 'GET');
export const crearCategoria = datos => pedir('/categorias', 'POST', datos);
export const actualizarCategoria = (id, datos) => pedir('/categorias/' + id, 'PUT', datos);
export const eliminarCategoria = id => pedir('/categorias/' + id, 'DELETE');

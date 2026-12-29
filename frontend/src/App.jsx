import { useEffect, useState } from 'react';
import Menu from './components/Menu';
import Inicio from './views/Inicio';
import Inventario from './views/Inventario';
import FormularioProducto from './views/FormularioProducto';
import DetalleProducto from './views/DetalleProducto';
import Categorias from './views/Categorias';
import * as api from './services/api';

const titulos = {
  inicio: 'Panel de control',
  inventario: 'Inventario de productos',
  registrar: 'Registrar producto',
  editar: 'Editar producto',
  detalle: 'Detalle del producto',
  categorias: 'Categorías'
};

export default function App() {
  const [vista, setVista] = useState('inicio');
  const [producto, setProducto] = useState(null);
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [conectado, setConectado] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  async function cargarDatos() {
    try {
      setProductos(await api.listarProductos());
      setCategorias(await api.listarCategorias());
      setConectado(true);
    } catch (error) {
      setConectado(false);
      setMensaje({ tipo: 'error', texto: error.message });
    }
  }

  // Cambia de pantalla. El producto solo se usa en el detalle y al editar.
  function abrir(nuevaVista, productoElegido = null) {
    setVista(nuevaVista);
    setProducto(productoElegido);
    setMensaje(null);
  }

  async function guardarProducto(datos) {
    try {
      if (producto) await api.actualizarProducto(producto.id, datos);
      else await api.crearProducto(datos);
      await cargarDatos();
      abrir('inventario');
      setMensaje({ tipo: 'success', texto: producto ? 'Producto actualizado.' : 'Producto registrado.' });
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    }
  }

  async function borrarProducto(p) {
    if (!window.confirm(`¿Eliminar el producto "${p.nombre}"?`)) return;
    try {
      await api.eliminarProducto(p.id);
      await cargarDatos();
      setMensaje({ tipo: 'success', texto: 'Producto eliminado.' });
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    }
  }

  return (
    <div className="app-shell">
      <Menu vista={vista} abrir={abrir} conectado={conectado} />
      <main className="main">
        <div className="topbar"><h1>{titulos[vista]}</h1></div>
        {mensaje && (
          <div className={'alert ' + mensaje.tipo} role="alert">
            <span>{mensaje.texto}</span>
            <button onClick={() => setMensaje(null)} aria-label="Cerrar mensaje">×</button>
          </div>
        )}
        {vista === 'inicio' && <Inicio productos={productos} categorias={categorias} abrir={abrir} borrar={borrarProducto} />}
        {vista === 'inventario' && <Inventario productos={productos} categorias={categorias} abrir={abrir} borrar={borrarProducto} />}
        {vista === 'registrar' && <FormularioProducto key="registrar" categorias={categorias} guardar={guardarProducto} abrir={abrir} />}
        {vista === 'editar' && <FormularioProducto key="editar" producto={producto} categorias={categorias} guardar={guardarProducto} abrir={abrir} />}
        {vista === 'detalle' && <DetalleProducto producto={producto} abrir={abrir} />}
        {vista === 'categorias' && <Categorias categorias={categorias} cargarDatos={cargarDatos} setMensaje={setMensaje} />}
      </main>
    </div>
  );
}

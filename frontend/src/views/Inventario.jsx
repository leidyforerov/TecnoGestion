import { useState } from 'react';
import TablaProductos from '../components/TablaProductos';

export default function Inventario({ productos, categorias, abrir, borrar }) {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');
  const filtrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()) &&
    (!categoria || p.categoria_id === Number(categoria))
  );
  return (
    <section>
      <div className="section-heading">
        <div><h2>Listado de productos</h2><p>{filtrados.length} de {productos.length} productos</p></div>
        <button className="primary" onClick={() => abrir('registrar')}>Nuevo producto</button>
      </div>
      <div className="filtros">
        <input type="search" aria-label="Buscar por nombre" placeholder="Buscar por nombre..."
          value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select aria-label="Filtrar por categoría" value={categoria} onChange={e => setCategoria(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>
      </div>
      <TablaProductos productos={filtrados} abrir={abrir} borrar={borrar} />
    </section>
  );
}

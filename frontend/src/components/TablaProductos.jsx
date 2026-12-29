import { dinero } from '../utils/formato';

export default function TablaProductos({ productos, abrir, borrar }) {
  if (productos.length === 0) return <p className="empty">No se encontraron productos.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id}>
              <td data-label="Producto"><b>{p.nombre}</b><small className="sub">{p.descripcion}</small></td>
              <td data-label="Categoría"><span className="category">{p.categoria}</span></td>
              <td data-label="Precio">{dinero(p.precio)}</td>
              <td data-label="Stock"><span className={p.stock > 5 ? 'stock good' : 'stock low'}>{p.stock}</span></td>
              <td data-label="Acciones">
                <div className="actions">
                  <button onClick={() => abrir('detalle', p)}>Ver</button>
                  <button onClick={() => abrir('editar', p)}>Editar</button>
                  <button className="delete" onClick={() => borrar(p)}>Eliminar</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

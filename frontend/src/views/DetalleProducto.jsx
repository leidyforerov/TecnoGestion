import { dinero } from '../utils/formato';

export default function DetalleProducto({ producto, abrir }) {
  return (
    <section className="form-card detail-card">
      <span className="category">{producto.categoria}</span>
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion || 'Sin descripción registrada.'}</p>
      <dl className="detail-grid">
        <div><dt>Precio</dt><dd>{dinero(producto.precio)}</dd></div>
        <div><dt>Stock disponible</dt><dd>{producto.stock} unidades</dd></div>
        <div><dt>Código</dt><dd>{producto.id}</dd></div>
      </dl>
      <div className="form-actions">
        <button className="secondary" onClick={() => abrir('inventario')}>Volver al inventario</button>
        <button className="primary" onClick={() => abrir('editar', producto)}>Editar</button>
      </div>
    </section>
  );
}

import TablaProductos from '../components/TablaProductos';
import { dinero } from '../utils/formato';

export default function Inicio({ productos, categorias, abrir, borrar }) {
  const unidades = productos.reduce((suma, p) => suma + p.stock, 0);
  const valor = productos.reduce((suma, p) => suma + p.precio * p.stock, 0);
  const tarjetas = [
    ['Productos registrados', productos.length, 'Referencias en el inventario'],
    ['Categorías', categorias.length, 'Tipos de productos'],
    ['Unidades disponibles', unidades, 'Existencias totales'],
    ['Valor del inventario', dinero(valor), 'Precio por unidades']
  ];
  return (
    <section>
      <p className="intro">Resumen de los productos registrados en el inventario.</p>
      <div className="stats">
        {tarjetas.map(([titulo, dato, detalle]) => (
          <article className="stat-card" key={titulo}><p>{titulo}</p><strong>{dato}</strong><small>{detalle}</small></article>
        ))}
      </div>
      <div className="section-heading">
        <div><h2>Productos recientes</h2><p>Últimos productos registrados</p></div>
        <button className="secondary" onClick={() => abrir('inventario')}>Ver inventario</button>
      </div>
      <TablaProductos productos={productos.slice(0, 5)} abrir={abrir} borrar={borrar} />
    </section>
  );
}

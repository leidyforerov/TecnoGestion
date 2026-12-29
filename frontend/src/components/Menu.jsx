export default function Menu({ vista, abrir, conectado }) {
  const clase = nombre => (vista === nombre ? 'nav active' : 'nav');
  return (
    <header className="sidebar">
      <div className="brand">
        <span className="brand-icon">T</span>
        <div><b>TecnoGestión</b><small>Panel administrativo</small></div>
      </div>
      <nav>
        <button className={clase('inicio')} onClick={() => abrir('inicio')}>Inicio</button>
        <button className={clase('inventario')} onClick={() => abrir('inventario')}>Inventario</button>
        <button className={clase('registrar')} onClick={() => abrir('registrar')}>Registrar producto</button>
        <button className={clase('categorias')} onClick={() => abrir('categorias')}>Categorías</button>
      </nav>
      <p className="estado">
        <span className={conectado ? 'status-dot' : 'status-dot off'}></span>
        {conectado ? 'Servidor conectado' : 'Servidor sin conexión'}
      </p>
    </header>
  );
}

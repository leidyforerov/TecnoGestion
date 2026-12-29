import { useState } from 'react';

const vacio = { nombre: '', descripcion: '', precio: '', stock: '', categoria_id: '' };

function validar(form) {
  const errores = {};
  if (form.nombre.trim().length < 2) errores.nombre = 'Escribe un nombre de al menos 2 caracteres.';
  if (form.precio === '' || Number(form.precio) < 0) errores.precio = 'Escribe un precio mayor o igual a 0.';
  if (form.stock === '' || Number(form.stock) < 0 || !Number.isInteger(Number(form.stock))) {
    errores.stock = 'Escribe un número entero mayor o igual a 0.';
  }
  if (form.categoria_id === '') errores.categoria_id = 'Selecciona una categoría.';
  return errores;
}

export default function FormularioProducto({ producto, categorias, guardar, abrir }) {
  const [form, setForm] = useState(producto || vacio);
  const [errores, setErrores] = useState({});

  // Actualiza el campo que cambió y quita su aviso de error.
  function cambiar(evento) {
    const { name, value } = evento.target;
    setForm({ ...form, [name]: value });
    setErrores({ ...errores, [name]: '' });
  }

  function enviar(evento) {
    evento.preventDefault();
    const encontrados = validar(form);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    guardar({
      nombre: form.nombre,
      descripcion: form.descripcion,
      precio: Number(form.precio),
      stock: Number(form.stock),
      categoria_id: Number(form.categoria_id)
    });
  }

  return (
    <section className="form-card">
      <h2>Información del producto</h2>
      <p>Los campos con * son obligatorios.</p>
      <form onSubmit={enviar} noValidate>
        <label>Nombre *
          <input name="nombre" value={form.nombre} onChange={cambiar} placeholder="Ej. Computador portátil" />
          {errores.nombre && <small className="campo-error">{errores.nombre}</small>}
        </label>
        <label>Descripción
          <textarea name="descripcion" value={form.descripcion} onChange={cambiar} placeholder="Características principales" />
        </label>
        <div className="form-grid">
          <label>Precio (COP) *
            <input name="precio" type="number" value={form.precio} onChange={cambiar} />
            {errores.precio && <small className="campo-error">{errores.precio}</small>}
          </label>
          <label>Unidades disponibles *
            <input name="stock" type="number" value={form.stock} onChange={cambiar} />
            {errores.stock && <small className="campo-error">{errores.stock}</small>}
          </label>
        </div>
        <label>Categoría *
          <select name="categoria_id" value={form.categoria_id} onChange={cambiar}>
            <option value="">Selecciona una categoría</option>
            {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
          {errores.categoria_id && <small className="campo-error">{errores.categoria_id}</small>}
        </label>
        <div className="form-actions">
          <button type="button" className="secondary" onClick={() => abrir('inventario')}>Cancelar</button>
          <button className="primary">Guardar producto</button>
        </div>
      </form>
    </section>
  );
}

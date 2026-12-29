import { useState } from 'react';
import { actualizarCategoria, crearCategoria, eliminarCategoria } from '../services/api';

const vacio = { nombre: '', descripcion: '' };

export default function Categorias({ categorias, cargarDatos, setMensaje }) {
  const [form, setForm] = useState(vacio);
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState('');

  function limpiar() {
    setForm(vacio);
    setEditando(null);
    setError('');
  }
  function editar(categoria) {
    setForm({ nombre: categoria.nombre, descripcion: categoria.descripcion });
    setEditando(categoria.id);
    setError('');
  }
  async function enviar(evento) {
    evento.preventDefault();
    if (form.nombre.trim().length < 2) return setError('Escribe un nombre de al menos 2 caracteres.');
    setError('');
    try {
      if (editando) await actualizarCategoria(editando, form);
      else await crearCategoria(form);
      await cargarDatos();
      setMensaje({ tipo: 'success', texto: editando ? 'Categoría actualizada.' : 'Categoría registrada.' });
      limpiar();
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message });
    }
  }
  async function eliminar(categoria) {
    if (!window.confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) return;
    try {
      await eliminarCategoria(categoria.id);
      await cargarDatos();
      setMensaje({ tipo: 'success', texto: 'Categoría eliminada.' });
      limpiar();
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message });
    }
  }

  return (
    <section className="dos-columnas">
      <form className="form-card" onSubmit={enviar} noValidate>
        <h2>{editando ? 'Editar categoría' : 'Nueva categoría'}</h2>
        <label>Nombre *
          <input value={form.nombre} placeholder="Ej. Redes"
            onChange={e => setForm({ ...form, nombre: e.target.value })} />
          {error && <small className="campo-error">{error}</small>}
        </label>
        <label>Descripción
          <textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
        </label>
        <div className="form-actions">
          {editando && <button type="button" className="secondary" onClick={limpiar}>Cancelar</button>}
          <button className="primary">Guardar categoría</button>
        </div>
      </form>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Categoría</th><th>Productos</th><th>Acciones</th></tr></thead>
          <tbody>
            {categorias.map(c => (
              <tr key={c.id}>
                <td data-label="Categoría"><b>{c.nombre}</b><small className="sub">{c.descripcion}</small></td>
                <td data-label="Productos">{c.total_productos}</td>
                <td data-label="Acciones">
                  <div className="actions">
                    <button onClick={() => editar(c)}>Editar</button>
                    <button className="delete" onClick={() => eliminar(c)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

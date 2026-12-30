const fs = require('fs');
const os = require('os');
const path = require('path');
const request = require('supertest');
const app = require('../src/app');
const { db, abrirBase } = require('../src/db');
const Producto = require('../src/models/productoModel');

const datosEjemplo = fs.readFileSync(path.join(__dirname, '..', '..', 'database', 'seed.sql'), 'utf8');

const productoValido = {
  nombre: 'Monitor 24 pulgadas', descripcion: 'Monitor LED', precio: 620000, stock: 4, categoria_id: 1
};

// Antes de cada prueba se dejan solo los datos de ejemplo.
beforeEach(() => {
  db.exec('DELETE FROM productos; DELETE FROM categorias; DELETE FROM sqlite_sequence;');
  db.exec(datosEjemplo);
});

describe('Productos', () => {
  test('GET lista los productos (200)', async () => {
    const res = await request(app).get('/api/productos');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
    expect(res.body[0]).toHaveProperty('categoria');
  });

  test('POST crea un producto (201)', async () => {
    const res = await request(app).post('/api/productos').send(productoValido);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ ...productoValido, categoria: 'Computadores' });
  });

  test.each([
    ['nombre vacío', { nombre: '' }],
    ['precio negativo', { precio: -2 }],
    ['precio vacío', { precio: '' }],
    ['stock con decimales', { stock: 1.5 }],
    ['categoría que no existe', { categoria_id: 999 }]
  ])('POST rechaza %s (400)', async (_caso, cambio) => {
    const res = await request(app).post('/api/productos').send({ ...productoValido, ...cambio });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test('PUT actualiza un producto (200)', async () => {
    const res = await request(app).put('/api/productos/1').send({ ...productoValido, stock: 7 });
    expect(res.status).toBe(200);
    expect(res.body.stock).toBe(7);
  });

  test('GET de un producto inexistente (404)', async () => {
    const res = await request(app).get('/api/productos/9999');
    expect(res.status).toBe(404);
  });

  test('GET con un id que no es número (400)', async () => {
    const res = await request(app).get('/api/productos/abc');
    expect(res.status).toBe(400);
  });

  test('DELETE elimina y luego responde 404', async () => {
    expect((await request(app).delete('/api/productos/1')).status).toBe(200);
    expect((await request(app).get('/api/productos/1')).status).toBe(404);
  });
});

describe('Categorías', () => {
  test('CRUD completo de una categoría', async () => {
    const creada = await request(app).post('/api/categorias').send({ nombre: 'Redes' });
    expect(creada.status).toBe(201);
    const url = `/api/categorias/${creada.body.id}`;
    const editada = await request(app).put(url).send({ nombre: 'Redes y cableado' });
    expect(editada.status).toBe(200);
    expect(editada.body.nombre).toBe('Redes y cableado');
    expect((await request(app).delete(url)).status).toBe(200);
    expect((await request(app).get(url)).status).toBe(404);
  });

  test('POST rechaza un nombre repetido (400)', async () => {
    const res = await request(app).post('/api/categorias').send({ nombre: 'computadores' });
    expect(res.status).toBe(400);
  });

  test('PUT rechaza el nombre de otra categoría (400)', async () => {
    const res = await request(app).put('/api/categorias/1').send({ nombre: 'Impresoras' });
    expect(res.status).toBe(400);
  });

  test('DELETE no borra una categoría con productos (400)', async () => {
    const res = await request(app).delete('/api/categorias/1');
    expect(res.status).toBe(400);
    expect((await request(app).get('/api/categorias/1')).status).toBe(200);
  });
});

describe('Servidor y base de datos', () => {
  test('JSON mal escrito (400)', async () => {
    const res = await request(app).post('/api/productos').set('Content-Type', 'application/json').send('{mal');
    expect(res.status).toBe(400);
  });

  test('Ruta inexistente responde JSON (404)', async () => {
    const res = await request(app).get('/api/nada');
    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
  });

  test('Fallo de la base de datos (500)', async () => {
    const simulado = jest.spyOn(Producto, 'listar').mockImplementation(() => { throw new Error('fallo'); });
    const res = await request(app).get('/api/productos');
    simulado.mockRestore();
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: 'Error interno del servidor.' });
  });

  test('Los datos se conservan al reiniciar', () => {
    const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'tecnogestion-'));
    const archivo = path.join(carpeta, 'prueba.sqlite');
    const primera = abrirBase(archivo);
    primera.prepare("INSERT INTO categorias (nombre) VALUES ('Redes')").run();
    primera.close();
    const segunda = abrirBase(archivo);
    const total = segunda.prepare('SELECT COUNT(*) AS total FROM categorias').get().total;
    segunda.close();
    fs.rmSync(carpeta, { recursive: true });
    expect(total).toBe(4);
  });
});

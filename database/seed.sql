-- Datos de ejemplo. Se cargan solo una vez, al crear la base.

INSERT INTO categorias (id, nombre, descripcion) VALUES
  (1, 'Computadores', 'Equipos de escritorio y portátiles'),
  (2, 'Impresoras', 'Impresoras y multifuncionales'),
  (3, 'Accesorios', 'Periféricos y complementos');

INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id) VALUES
  ('Portátil Lenovo IdeaPad', 'Portátil para estudio y trabajo', 2450000, 8, 1),
  ('Impresora Epson EcoTank', 'Impresora multifuncional', 980000, 5, 2),
  ('Teclado USB', 'Teclado alámbrico', 65000, 20, 3);

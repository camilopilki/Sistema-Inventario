import Database from '@tauri-apps/plugin-sql';

// Función para obtener la conexión a la BD
export async function getDb() {
  return await Database.load('sqlite:inventario.db');
}

// Búsqueda ultrarrápida para la pistola lectora
export async function buscarProductoPorCodigo(codigo) {
  try {
    const db = await getDb();
    const resultado = await db.select(
      'SELECT * FROM productos WHERE codigo_barras = $1 LIMIT 1',
      [codigo]
    );
    return resultado.length > 0 ? resultado[0] : null;
  } catch (error) {
    console.error("Error consultando la base de datos:", error);
    return null;
  }
}
// Obtener todos los productos para llenar la tabla del inventario
export async function obtenerTodosLosProductos() {
  try {
    const db = await getDb();
    // Ordenamos para que los últimos agregados salgan primero
    return await db.select('SELECT * FROM productos ORDER BY id DESC');
  } catch (error) {
    console.error("Error obteniendo productos:", error);
    return [];
  }
}

// Agregar un nuevo producto o actualizarlo si el código ya existe
export async function guardarProducto(producto) {
  try {
    const db = await getDb();
    await db.execute(
      `INSERT INTO productos (codigo_barras, nombre, precio_costo, precio_venta, stock)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT(codigo_barras) DO UPDATE SET
         nombre = excluded.nombre,
         precio_costo = excluded.precio_costo,
         precio_venta = excluded.precio_venta,
         stock = excluded.stock`,
      [producto.codigo_barras, producto.nombre, parseFloat(producto.precio_costo), parseFloat(producto.precio_venta), parseInt(producto.stock)]
    );
    return true;
  } catch (error) {
    console.error("Error guardando producto:", error);
    return false;
  }
}
// Registrar una venta y descontar stock
export async function registrarVenta(carrito, total) {
  try {
    const db = await getDb();
    
    // 1. Crear la cabecera de la venta
    const resultVenta = await db.execute(
      'INSERT INTO ventas (total) VALUES ($1)',
      [total]
    );
    const ventaId = resultVenta.lastInsertId;

    // 2. Guardar el detalle de cada producto y descontar su stock
    for (const item of carrito) {
      await db.execute(
        'INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4)',
        [ventaId, item.id, item.cantidad, item.precio_venta]
      );
      
      await db.execute(
        'UPDATE productos SET stock = stock - $1 WHERE id = $2',
        [item.cantidad, item.id]
      );
    }
    return true;
  } catch (error) {
    console.error("Error registrando la venta:", error);
    return false;
  }
}

// Obtener historial de ventas para los reportes
export async function obtenerHistorialVentas() {
  try {
    const db = await getDb();
    return await db.select('SELECT id, fecha, total FROM ventas ORDER BY fecha DESC LIMIT 100');
  } catch (error) {
    console.error("Error obteniendo historial:", error);
    return [];
  }
}
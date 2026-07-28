import { useState, useEffect } from 'react';
import { guardarProducto, obtenerTodosLosProductos } from './services/db';

export default function Inventario() {
  const [productos, setProductos] = useState([]);
  const [formulario, setFormulario] = useState({
    codigo_barras: '', nombre: '', precio_costo: '', precio_venta: '', stock: ''
  });

  // Cargar productos al iniciar la pantalla
  const cargarProductos = async () => {
    const data = await obtenerTodosLosProductos();
    setProductos(data);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const exito = await guardarProducto(formulario);
    if (exito) {
      alert('Producto guardado correctamente ✅');
      setFormulario({ codigo_barras: '', nombre: '', precio_costo: '', precio_venta: '', stock: '' });
      cargarProductos(); // Refrescar la tabla
    } else {
      alert('Error al guardar el producto ❌');
    }
  };

  return (
    <div>
      <h2 style={{ color: '#333', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>📦 Gestión de Inventario</h2>
      
      {/* Formulario de Ingreso */}
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', gridTemplateColumns: '1fr 1fr', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <label>Código de Barras (Escanea o escribe):</label>
          <input name="codigo_barras" value={formulario.codigo_barras} onChange={handleChange} required autoFocus style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div>
          <label>Nombre del Producto:</label>
          <input name="nombre" value={formulario.nombre} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div>
          <label>Stock Inicial:</label>
          <input name="stock" type="number" value={formulario.stock} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div>
          <label>Precio Costo ($):</label>
          <input name="precio_costo" type="number" value={formulario.precio_costo} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <div>
          <label>Precio Venta ($):</label>
          <input name="precio_venta" type="number" value={formulario.precio_venta} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>
        <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1.1rem' }}>
          💾 Guardar Producto
        </button>
      </form>

      {/* Tabla de Productos */}
      <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3>Catálogo Actual ({productos.length})</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5', textAlign: 'left' }}>
              <th style={{ padding: '10px' }}>Código</th>
              <th style={{ padding: '10px' }}>Nombre</th>
              <th style={{ padding: '10px' }}>Stock</th>
              <th style={{ padding: '10px' }}>Precio Venta</th>
            </tr>
          </thead>
          <tbody>
            {productos.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{p.codigo_barras}</td>
                <td style={{ padding: '10px' }}>{p.nombre}</td>
                <td style={{ padding: '10px' }}>{p.stock}</td>
                <td style={{ padding: '10px', color: '#2e7d32', fontWeight: 'bold' }}>${p.precio_venta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
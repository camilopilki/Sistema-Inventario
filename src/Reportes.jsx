import { useState, useEffect } from 'react';
import { obtenerHistorialVentas } from './services/db';

export default function Reportes() {
  const [ventas, setVentas] = useState([]);

  useEffect(() => {
    const cargarVentas = async () => {
      const data = await obtenerHistorialVentas();
      setVentas(data);
    };
    cargarVentas();
  }, []);

  const totalIngresos = ventas.reduce((suma, venta) => suma + venta.total, 0);

  return (
    <div>
      <h2 style={{ color: '#333', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>📊 Reportes de Ventas</h2>
      
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ backgroundColor: '#e3f2fd', padding: '20px', borderRadius: '8px', flex: 1, border: '1px solid #90caf9' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#1565c0' }}>Total Ingresos</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>${totalIngresos}</p>
        </div>
        <div style={{ backgroundColor: '#e8f5e9', padding: '20px', borderRadius: '8px', flex: 1, border: '1px solid #a5d6a7' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>Ventas Realizadas</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>{ventas.length} tickets</p>
        </div>
      </div>

      <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3>Historial de Tickets Recientes</h3>
        {ventas.length === 0 ? (
          <p style={{ color: '#999' }}>Aún no hay ventas registradas.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>N° Ticket</th>
                <th style={{ padding: '10px' }}>Fecha y Hora</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Total Venta</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map(v => (
                <tr key={v.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>#{v.id}</td>
                  <td style={{ padding: '10px' }}>{new Date(v.fecha).toLocaleString()}</td>
                  <td style={{ padding: '10px', textAlign: 'right', color: '#2e7d32', fontWeight: 'bold' }}>${v.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
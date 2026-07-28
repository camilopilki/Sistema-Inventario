import { useState } from 'react';
import Caja from './Caja';
import Inventario from './Inventario';
import Reportes from './Reportes';
import './App.css';

function App() {
  const [vistaActual, setVistaActual] = useState('caja');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f2f5', padding: '20px', fontFamily: 'sans-serif' }}>
      {/* Menú de Navegación Superior */}
      <header style={{ display: 'flex', gap: '15px', marginBottom: '20px', backgroundColor: '#fff', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <button 
          onClick={() => setVistaActual('caja')}
          style={{ padding: '10px 20px', fontSize: '1.2rem', cursor: 'pointer', border: 'none', borderRadius: '5px', backgroundColor: vistaActual === 'caja' ? '#2196f3' : '#e0e0e0', color: vistaActual === 'caja' ? 'white' : '#333' }}
        >
          🛒 Caja
        </button>
        <button 
          onClick={() => setVistaActual('inventario')}
          style={{ padding: '10px 20px', fontSize: '1.2rem', cursor: 'pointer', border: 'none', borderRadius: '5px', backgroundColor: vistaActual === 'inventario' ? '#2196f3' : '#e0e0e0', color: vistaActual === 'inventario' ? 'white' : '#333' }}
        >
          📦 Inventario
        </button>
        <button 
          onClick={() => setVistaActual('reportes')}
          style={{ padding: '10px 20px', fontSize: '1.2rem', cursor: 'pointer', border: 'none', borderRadius: '5px', backgroundColor: vistaActual === 'reportes' ? '#2196f3' : '#e0e0e0', color: vistaActual === 'reportes' ? 'white' : '#333' }}
        >
          📊 Reportes
        </button>
      </header>

      {/* Contenedor Dinámico */}
      <main style={{ maxWidth: '900px', margin: '0 auto' }}>
        {vistaActual === 'caja' && <Caja />}
        {vistaActual === 'inventario' && <Inventario />}
        {vistaActual === 'reportes' && <Reportes />}
      </main>
    </div>
  );
}

export default App;
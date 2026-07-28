import { useState, useRef } from 'react';
import { buscarProductoPorCodigo, registrarVenta } from './services/db';
import './App.css';

function Caja() {
  const [carrito, setCarrito] = useState([]);
  const [errorLocal, setErrorLocal] = useState('');
  const inputRef = useRef(null); // Para devolver el foco al input después de interactuar

  // Función principal para manejar el escaneo de la pistola
  const handleEscaner = async (e) => {
    if (e.key === 'Enter' && e.target.value.trim() !== '') {
      const codigo = e.target.value.trim();
      setErrorLocal('');
      
      const productoDb = await buscarProductoPorCodigo(codigo);
      
      if (productoDb) {
        // Verificar si el producto ya está en el carrito para sumar la cantidad
        setCarrito((carritoActual) => {
          const indexExistente = carritoActual.findIndex(p => p.id === productoDb.id);
          
          if (indexExistente >= 0) {
            // Clonamos el carrito y sumamos 1 a la cantidad
            const nuevoCarrito = [...carritoActual];
            nuevoCarrito[indexExistente].cantidad += 1;
            return nuevoCarrito;
          } else {
            // Si no existe, lo agregamos con cantidad 1
            return [...carritoActual, { ...productoDb, cantidad: 1 }];
          }
        });
      } else {
        setErrorLocal(`El código ${codigo} no está registrado.`);
      }

      // Limpiamos el input
      e.target.value = '';
    }
  };

  // Calcula el total sumando (precio * cantidad) de cada item
  const totalPagar = carrito.reduce((total, item) => total + (item.precio_venta * item.cantidad), 0);

  // Función para vaciar la caja
  const cancelarVenta = () => {
    if(confirm('¿Estás seguro de cancelar esta venta?')) {
      setCarrito([]);
      setErrorLocal('');
      inputRef.current?.focus();
    }
  };

  // Función para procesar el pago y registrar la venta en la BD
  const confirmarVenta = async () => {
    if (carrito.length === 0) return;
    
    const exito = await registrarVenta(carrito, totalPagar);
    if (exito) {
      alert(`✅ Venta registrada con éxito. Total cobrado: $${totalPagar}`);
      setCarrito([]); // Vaciamos el carrito
      inputRef.current?.focus(); // Devolvemos el foco al input
    } else {
      alert('❌ Hubo un error al registrar la venta.');
    }
  };

  return (
    <main className="container" style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Módulo de Caja 🛒</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
        <p style={{ color: '#666' }}>Pasa el producto por la pistola lectora o escribe el código</p>
        <input
          ref={inputRef}
          type="text"
          placeholder="Escanea aquí..."
          onKeyDown={handleEscaner}
          autoFocus
          style={{ 
            padding: '15px', 
            fontSize: '1.5rem', 
            width: '100%', 
            maxWidth: '500px', 
            borderRadius: '8px',
            border: '2px solid #2196f3',
            outline: 'none'
          }}
        />
        {errorLocal && <p style={{ color: '#d32f2f', fontWeight: 'bold', marginTop: '10px' }}>❌ {errorLocal}</p>}
      </div>

      <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Lista de Compras</h2>
        
        {carrito.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999', padding: '20px 0' }}>El carrito está vacío.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Producto</th>
                <th style={{ padding: '10px', textAlign: 'center' }}>Cant.</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Precio</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {carrito.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px' }}>{item.nombre}</td>
                  <td style={{ padding: '10px', textAlign: 'center' }}>{item.cantidad}</td>
                  <td style={{ padding: '10px', textAlign: 'right' }}>${item.precio_venta}</td>
                  <td style={{ padding: '10px', textAlign: 'right', fontWeight: 'bold' }}>
                    ${item.precio_venta * item.cantidad}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #eee' }}>
          <div>
            <button 
              onClick={cancelarVenta}
              disabled={carrito.length === 0}
              style={{ padding: '10px 20px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '5px', cursor: carrito.length === 0 ? 'not-allowed' : 'pointer', opacity: carrito.length === 0 ? 0.5 : 1, marginRight: '10px' }}
            >
              Cancelar Venta
            </button>
            <button 
              onClick={confirmarVenta}
              disabled={carrito.length === 0}
              style={{ padding: '10px 20px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '5px', cursor: carrito.length === 0 ? 'not-allowed' : 'pointer', opacity: carrito.length === 0 ? 0.5 : 1, fontSize: '1.1rem', fontWeight: 'bold' }}
            >
              💳 Cobrar
            </button>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: 0, fontSize: '1.2rem', color: '#666' }}>Total a Pagar:</p>
            <p style={{ margin: 0, fontSize: '2.5rem', fontWeight: 'bold', color: '#2e7d32' }}>
              ${totalPagar}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Caja;
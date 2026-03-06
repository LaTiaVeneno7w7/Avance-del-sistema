import React, { useState } from 'react';
import { ArrowLeft, Save, X, PackagePlus, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NuevaEntrada = () => {
  const navigate = useNavigate();

  const [detalle, setDetalle] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const totalIngreso = detalle.reduce((acc, item) => acc + item.subtotal, 0);

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      
      <div style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
          <button 
            onClick={() => navigate('/entradas')} 
            style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'transparent', color: '#8892b0', cursor: 'pointer', padding: 0, width: 'fit-content' }}
          >
            <ArrowLeft size={18} /> Volver a Entradas
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <PackagePlus size={32} color="#1f6feb" />
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Registrar Nueva Entrada</h2>
          </div>
          <p style={{ color: '#8892b0', margin: 0 }}>Ingresa nueva mercadería al almacén detallando los productos de la factura o guía.</p>
        </div>

        <form onSubmit={handleSubmit}>
          
          <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', borderRadius: '15px', marginBottom: '25px', boxSizing: 'border-box' }}>
            <h3 style={{ color: '#64ffda', marginTop: 0, marginBottom: '20px', fontSize: '1.1rem', borderBottom: '1px solid rgba(100,255,218,0.2)', paddingBottom: '10px' }}>
              Datos del Documento de Ingreso
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Tipo de Movimiento</label>
                <select style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} required defaultValue="">
                  <option value="" disabled>Seleccione el tipo...</option>
                  <option value="compra">Compra a Proveedor</option>
                  <option value="ajuste">Ajuste de Inventario</option>
                  <option value="devolucion">Devolución de Cliente</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Tipo de Documento</label>
                <select style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} required defaultValue="">
                  <option value="" disabled>Seleccione el documento...</option>
                  <option value="factura">Factura</option>
                  <option value="boleta">Boleta</option>
                  <option value="guia">Guía de Remisión</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>N° de Documento</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="EJ: F001-000123" required style={{ width: '100%', textTransform: 'uppercase' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Fecha de Ingreso</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="date" required style={{ width: '100%', colorScheme: 'dark' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', borderRadius: '15px', boxSizing: 'border-box' }}>
            <h3 style={{ color: '#64ffda', marginTop: 0, marginBottom: '20px', fontSize: '1.1rem', borderBottom: '1px solid rgba(100,255,218,0.2)', paddingBottom: '10px' }}>
              Lista de Repuestos Recibidos
            </h3>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'flex-end', marginBottom: '25px', background: 'rgba(10,25,47,0.4)', padding: '20px', borderRadius: '10px', border: '1px dashed rgba(100,255,218,0.3)' }}>
              
              <div style={{ flex: '2', minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.85rem' }}>Seleccionar Repuesto</label>
                <select style={{ width: '100%', padding: '12px 15px', borderRadius: '8px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} defaultValue="">
                  <option value="" disabled>Seleccione el repuesto...</option>
                  {/* Aquí se cargarán los repuestos de la base de datos */}
                </select>
              </div>

              <div style={{ flex: '1', minWidth: '120px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.85rem' }}>Cantidad</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="number" placeholder="0" style={{ width: '100%' }} />
                </div>
              </div>

              <div style={{ flex: '1', minWidth: '120px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.85rem' }}>Costo Unit. (S/)</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="number" step="0.01" placeholder="0.00" style={{ width: '100%' }} />
                </div>
              </div>

              <button type="button" style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '0 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', height: '47px' }}>
                <Plus size={18} /> Agregar
              </button>
            </div>

            <div style={{ overflowX: 'auto', width: '100%' }}>
              <table style={{ width: '100%', minWidth: '900px', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(100,255,218,0.2)', background: 'rgba(10,25,47,0.3)' }}>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem' }}>CÓDIGO</th>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem' }}>REPUESTO</th>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem' }}>CATEGORÍA</th>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem' }}>MARCA</th>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem', textAlign: 'center' }}>CANT.</th>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem', textAlign: 'right' }}>P. UNITARIO</th>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem', textAlign: 'right' }}>SUBTOTAL</th>
                    <th style={{ padding: '12px 10px', color: '#64ffda', fontSize: '0.85rem', textAlign: 'center' }}>QUITAR</th>
                  </tr>
                </thead>
                <tbody>
                  {detalle.length === 0 ? (
                    <tr>
                      <td colSpan="8" style={{ textAlign: 'center', padding: '30px', color: '#8892b0' }}>
                        No hay productos agregados a la lista de recepción.
                      </td>
                    </tr>
                  ) : (
                    detalle.map((item, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '15px 10px', color: '#8892b0', fontWeight: 'bold' }}>{item.codigo}</td>
                        <td style={{ padding: '15px 10px', color: '#fff' }}>{item.nombre}</td>
                        <td style={{ padding: '15px 10px', color: '#8892b0', fontSize: '0.9rem' }}>{item.categoria}</td>
                        <td style={{ padding: '15px 10px', color: '#8892b0', fontSize: '0.9rem' }}>{item.marca}</td>
                        <td style={{ padding: '15px 10px', textAlign: 'center', fontWeight: 'bold', color: '#fff' }}>{item.cantidad}</td>
                        <td style={{ padding: '15px 10px', textAlign: 'right' }}>S/ {item.precio_unitario.toFixed(2)}</td>
                        <td style={{ padding: '15px 10px', textAlign: 'right', color: '#64ffda', fontWeight: 'bold' }}>S/ {item.subtotal.toFixed(2)}</td>
                        <td style={{ padding: '15px 10px', textAlign: 'center' }}>
                          <button type="button" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ff4d4d' }}>
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px', paddingRight: '10px' }}>
              <h3 style={{ color: '#fff', fontSize: '1.2rem', margin: 0 }}>
                <span style={{ color: '#8892b0', fontSize: '1rem', marginRight: '15px' }}>TOTAL INGRESO:</span> 
                S/ {totalIngreso.toFixed(2)}
              </h3>
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '30px' }}>
            <button type="button" onClick={() => navigate('/entradas')} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
              <X size={18} /> Cancelar
            </button>
            <button type="submit" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#64ffda', color: '#0a192f', border: 'none', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
              <Save size={18} /> Procesar Recepción
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default NuevaEntrada;
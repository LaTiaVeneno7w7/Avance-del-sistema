import React, { useState } from 'react';
import { ArrowLeft, AlertTriangle, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StockCritico = () => {
  const navigate = useNavigate();
  const [repuestosCriticos] = useState([]);

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%', animation: 'fadeIn 0.5s ease-in-out' }}>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
        <button 
          onClick={() => navigate('/dashboard')} 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'transparent', color: '#8892b0', cursor: 'pointer', padding: 0, width: 'fit-content' }}
        >
          <ArrowLeft size={18} /> Volver al Dashboard
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <AlertTriangle size={32} color="#ff4d4d" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Atención: Stock Crítico</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Reporte automático de repuestos que han bajado de su límite mínimo permitido.</p>
          </div>
        </div>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, minWidth: '250px', background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input 
              type="text" 
              placeholder="Ingresa el repuesto que quieras buscar..." 
              style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} 
            />
          </div>
          <button style={{ background: '#ff4d4d', color: '#fff', border: 'none', padding: '0 30px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', height: '48px' }}>
            Buscar Alerta
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(255,77,77,0.3)' }}>
              <th style={{ padding: '15px 10px', color: '#ff4d4d' }}>CÓDIGO</th>
              <th style={{ padding: '15px 10px', color: '#ff4d4d' }}>REPUESTO</th>
              <th style={{ padding: '15px 10px', color: '#ff4d4d' }}>MARCA</th>
              <th style={{ padding: '15px 10px', color: '#ff4d4d', textAlign: 'center' }}>STOCK ACTUAL</th>
              <th style={{ padding: '15px 10px', color: '#ff4d4d', textAlign: 'center' }}>MÍNIMO REQUERIDO</th>
            </tr>
          </thead>
          <tbody>
            {repuestosCriticos.length > 0 ? repuestosCriticos.map((rep, index) => (
              <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }} className="table-row-hover">
                <td style={{ padding: '18px 10px', color: '#ffc107', fontWeight: 'bold' }}>{rep.codigo}</td>
                <td style={{ padding: '18px 10px', color: '#fff' }}>{rep.nombre}</td>
                <td style={{ padding: '18px 10px', color: '#8892b0' }}>{rep.marca}</td>
                <td style={{ padding: '18px 10px', textAlign: 'center' }}>
                  <span style={{ background: 'rgba(255,77,77,0.1)', color: '#ff4d4d', padding: '5px 12px', borderRadius: '5px', fontWeight: 'bold' }}>
                    {rep.stock_actual}
                  </span>
                </td>
                <td style={{ padding: '18px 10px', textAlign: 'center', color: '#8892b0' }}>{rep.stock_minimo}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: '#8892b0' }}>
                  No hay repuestos con stock crítico en este momento.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockCritico;
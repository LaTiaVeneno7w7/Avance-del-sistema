import React from 'react';
import { ArrowLeft, Package, Search } from 'lucide-react'; // Corregido aquí
import { useNavigate } from 'react-router-dom';

const KitsGnv = () => {
  const navigate = useNavigate();

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
        <button 
          onClick={() => navigate('/dashboard')} 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'transparent', color: '#8892b0', cursor: 'pointer', padding: 0, width: 'fit-content' }}
        >
          <ArrowLeft size={18} /> Volver al Dashboard
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Package size={32} color="#64ffda" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Kits GNV Disponibles</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Visor exclusivo del inventario de equipos completos para conversión.</p>
          </div>
        </div>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, minWidth: '250px', background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input 
              type="text" 
              placeholder="Ingresa el código o nombre del kit..." 
              style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} 
            />
          </div>
          <button style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '0 30px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', height: '48px' }}>
            Buscar Kit
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(100,255,218,0.3)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>CÓDIGO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DESCRIPCIÓN DEL KIT</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>MARCA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>COSTO (SOLES)</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center' }}>STOCK TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {/* Los datos de los kits se cargarán desde la API aquí */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KitsGnv;
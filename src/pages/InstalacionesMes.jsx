import React from 'react';
import { ArrowLeft, CheckCircle, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InstalacionesMes = () => {
  const navigate = useNavigate();

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
        <button onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'transparent', color: '#8892b0', cursor: 'pointer', padding: 0, width: 'fit-content' }}>
          <ArrowLeft size={18} /> Volver al Dashboard
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <CheckCircle size={32} color="#1f6feb" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Instalaciones del Mes</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Reporte de solo lectura de conversiones realizadas en el mes actual.</p>
          </div>
        </div>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, minWidth: '250px', background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Ingresa placa o documento para buscar en este mes..." style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} />
          </div>
          <button style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '0 30px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', height: '48px' }}>
            Buscar
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(31,111,235,0.3)' }}>
              <th style={{ padding: '15px 10px', color: '#1f6feb' }}>FECHA</th>
              <th style={{ padding: '15px 10px', color: '#1f6feb' }}>PLACA</th>
              <th style={{ padding: '15px 10px', color: '#1f6feb' }}>DNI CLIENTE</th>
              <th style={{ padding: '15px 10px', color: '#1f6feb' }}>DOCUMENTO REF.</th>
              <th style={{ padding: '15px 10px', color: '#1f6feb' }}>TÉCNICO ASIGNADO</th>
            </tr>
          </thead>
          <tbody>
            {/* Los datos de instalaciones se cargarán dinámicamente aquí */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InstalacionesMes;
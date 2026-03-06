import React, { useState } from 'react';
import { Car, Plus, Edit, Trash2, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Autos = () => {
  const navigate = useNavigate();

  const [autos] = useState([]);

  return (
    <div className="repuestos-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Car size={32} color="#64ffda" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Gestión de Autos</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Directorio de vehículos registrados para instalación o mantenimiento.</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/nuevo-auto')}
          style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' }} 
          className="btn-nuevo"
        >
          <Plus size={18} /> Nuevo Auto
        </button>
      </div>

      <div className="navy-glass-card" style={{ maxWidth: '100%', padding: '30px' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Coloque la placa o propietario que desea buscar" style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} />
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(100,255,218,0.2)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Placa</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Marca</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Modelo</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Año</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Propietario (Cliente)</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {autos.map((auto) => (
              <tr key={auto.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }} className="table-row-hover">
                <td style={{ padding: '15px 10px', fontWeight: 'bold', color: '#fff', letterSpacing: '1px' }}>{auto.placa}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{auto.marca}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{auto.modelo}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{auto.anio}</td>
                <td style={{ padding: '15px 10px', fontWeight: '500' }}>{auto.propietario}</td>
                <td style={{ padding: '15px 10px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#1f6feb' }} title="Editar"><Edit size={18} /></button>
                  <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ff4d4d' }} title="Eliminar"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Autos;
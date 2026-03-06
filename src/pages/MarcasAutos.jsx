import React, { useState } from 'react';
import { Tag, Plus, Edit, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MarcasAutos = () => {
  const navigate = useNavigate();
  const [marcas] = useState([]);

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%', animation: 'fadeIn 0.5s ease-in-out' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Tag size={32} color="#64ffda" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Marcas de Autos</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Administración de las marcas de vehículos permitidas en el sistema.</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/nueva-marca-auto')}
          style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'transform 0.2s ease' }} 
        >
          <Plus size={18} /> Nueva Marca
        </button>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Coloque la marca que desea buscar..." style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} />
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(100,255,218,0.3)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda', width: '80px' }}>ID</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>NOMBRE DE LA MARCA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>ESTADO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center', width: '100px' }}>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {marcas.length > 0 ? marcas.map((marca) => (
              <tr key={marca.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s ease' }} className="table-row-hover">
                <td style={{ padding: '18px 10px', fontWeight: 'bold', color: '#8892b0' }}>{marca.id}</td>
                <td style={{ padding: '18px 10px', fontWeight: 'bold', color: '#fff', fontSize: '1.1rem' }}>{marca.nombre}</td>
                <td style={{ padding: '18px 10px' }}>
                  <span style={{
                    padding: '5px 12px', borderRadius: '5px', fontSize: '0.85rem', fontWeight: 'bold',
                    background: marca.estado === 'Activo' ? 'rgba(100,255,218,0.1)' : 'rgba(255,77,77,0.1)',
                    color: marca.estado === 'Activo' ? '#64ffda' : '#ff4d4d'
                  }}>
                    {marca.estado}
                  </span>
                </td>
                <td style={{ padding: '18px 10px', display: 'flex', justifyContent: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#1f6feb' }} title="Editar Marca">
                    <Edit size={20} />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#8892b0' }}>
                  No se han registrado marcas de autos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarcasAutos;
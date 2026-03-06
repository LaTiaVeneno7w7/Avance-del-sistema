import React, { useState } from 'react';
import { Layers, Plus, Edit, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Categorias = () => {
  const navigate = useNavigate();

  const [categorias] = useState([]);

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Layers size={32} color="#64ffda" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Categorías de Repuestos</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Administración de las familias o grupos de inventario.</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/nueva-categoria')}
          style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }} 
        >
          <Plus size={18} /> Nueva Categoría
        </button>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Coloque la categoría que desea buscar..." style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} />
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(100,255,218,0.3)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>ID</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>NOMBRE DE CATEGORÍA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DESCRIPCIÓN</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>ESTADO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center', width: '100px' }}>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((cat) => (
              <tr key={cat.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '18px 10px', fontWeight: 'bold', color: '#8892b0' }}>{cat.id}</td>
                <td style={{ padding: '18px 10px', fontWeight: 'bold', color: '#fff' }}>{cat.nombre}</td>
                <td style={{ padding: '18px 10px', color: '#8892b0' }}>{cat.descripcion}</td>
                <td style={{ padding: '18px 10px' }}>
                  <span style={{
                    padding: '5px 12px', borderRadius: '5px', fontSize: '0.85rem', fontWeight: 'bold',
                    background: cat.estado === 'Activo' ? 'rgba(100,255,218,0.1)' : 'rgba(255,77,77,0.1)',
                    color: cat.estado === 'Activo' ? '#64ffda' : '#ff4d4d'
                  }}>
                    {cat.estado}
                  </span>
                </td>
                <td style={{ padding: '18px 10px', display: 'flex', justifyContent: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#1f6feb' }} title="Editar Categoría">
                    <Edit size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Categorias;
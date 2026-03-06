import React, { useState } from 'react';
import { Package, Plus, Edit, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Repuestos = () => {
  const navigate = useNavigate();
  const [repuestos] = useState([]);

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%', animation: 'fadeIn 0.5s ease-in-out' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ background: 'rgba(100, 255, 218, 0.1)', padding: '10px', borderRadius: '10px' }}>
            <Package size={32} color="#64ffda" />
          </div>
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Catálogo de Repuestos</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Gestión principal del inventario y stock físico del taller.</p>
          </div>
        </div>

        <button
          onClick={() => navigate('/nuevo-repuesto')}
          style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'transform 0.2s ease' }}
        >
          <Plus size={18} /> Nuevo Repuesto
        </button>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Buscar por código, nombre o marca..." style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} />
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(100,255,218,0.3)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>CÓDIGO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>NOMBRE / DESCRIPCIÓN</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>CATEGORÍA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>MARCA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>COSTO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center' }}>STOCK</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center', width: '100px' }}>ACCIONES</th>
            </tr>
          </thead>
          <tbody>
            {repuestos.length > 0 ? repuestos.map((rep) => (
              <tr key={rep.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }} className="table-row-hover">
                <td style={{ padding: '18px 10px', fontWeight: 'bold', color: '#64ffda' }}>{rep.codigo}</td>
                <td style={{ padding: '18px 10px', fontWeight: 'bold', color: '#fff' }}>{rep.nombre}</td>
                <td style={{ padding: '18px 10px', color: '#8892b0' }}>{rep.categoria}</td>
                <td style={{ padding: '18px 10px', color: '#8892b0' }}>{rep.marca}</td>
                <td style={{ padding: '18px 10px', color: '#fff' }}>{rep.costo}</td>
                <td style={{ padding: '18px 10px', textAlign: 'center' }}>
                  <span style={{
                    padding: '5px 12px', borderRadius: '5px', fontSize: '0.9rem', fontWeight: 'bold',
                    background: rep.stock <= 5 ? 'rgba(255,77,77,0.1)' : 'rgba(100,255,218,0.1)',
                    color: rep.stock <= 5 ? '#ff4d4d' : '#64ffda'
                  }}>
                    {rep.stock} un.
                  </span>
                </td>
                <td style={{ padding: '18px 10px', display: 'flex', justifyContent: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#1f6feb' }}>
                    <Edit size={20} />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: '#8892b0' }}>
                  No se encontraron repuestos en el catálogo.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Repuestos;
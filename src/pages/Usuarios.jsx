import React, { useState } from 'react';
import { Users, Plus, Edit, Trash2, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Usuarios = () => {
  const navigate = useNavigate();
  const [usuarios] = useState([]);

  return (
    <div className="repuestos-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Users size={32} color="#64ffda" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Gestión de Usuarios</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Administración del personal técnico y jefatura del taller.</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/nuevo-usuario')}
          style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' }} 
          className="btn-nuevo"
        >
          <Plus size={18} /> Nuevo Usuario
        </button>
      </div>

      <div className="navy-glass-card" style={{ maxWidth: '100%', padding: '30px' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Ingresa el usuario que quieras buscar..." style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} />
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(100,255,218,0.2)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DNI</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Nombres y Apellidos</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Usuario (Username)</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Celular</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Rol</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Estado</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.length > 0 ? (
              usuarios.map((user) => (
                <tr key={user.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }} className="table-row-hover">
                  <td style={{ padding: '15px 10px', fontWeight: 'bold', color: '#fff' }}>{user.dni}</td>
                  <td style={{ padding: '15px 10px', fontWeight: '500' }}>
                    {`${user.nombres} ${user.apellido_paterno} ${user.apellido_materno}`}
                  </td>
                  <td style={{ padding: '15px 10px', color: '#8892b0' }}>@{user.username}</td>
                  <td style={{ padding: '15px 10px' }}>{user.celular}</td>
                  <td style={{ padding: '15px 10px', color: '#1f6feb', fontWeight: 'bold' }}>{user.rol}</td>
                  <td style={{ padding: '15px 10px' }}>
                    <span style={{
                      padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem',
                      background: user.estado === 'Activo' ? 'rgba(100,255,218,0.1)' : 'rgba(255,77,77,0.1)',
                      color: user.estado === 'Activo' ? '#64ffda' : '#ff4d4d'
                    }}>
                      {user.estado}
                    </span>
                  </td>
                  <td style={{ padding: '15px 10px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#1f6feb' }} title="Editar"><Edit size={18} /></button>
                    <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ff4d4d' }} title="Eliminar"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ padding: '30px', textAlign: 'center', color: '#8892b0' }}>
                  No se encontraron usuarios registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Usuarios;
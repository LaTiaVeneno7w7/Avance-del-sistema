import React, { useState } from 'react';
import { Contact, Plus, Edit, Trash2, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Clientes = () => {
  const navigate = useNavigate();

  const [clientes] = useState([]);

  return (
    <div className="repuestos-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Contact size={32} color="#64ffda" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Directorio de Clientes</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Gestión de datos de contacto de los dueños de los vehículos.</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/nuevo-cliente')}
          style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }} 
          className="btn-nuevo"
        >
          <Plus size={18} /> Nuevo Cliente
        </button>
      </div>

      <div className="navy-glass-card" style={{ maxWidth: '100%', padding: '30px' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 1, background: 'rgba(10,25,47,0.5)' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Coloque el DNI o nombre del cliente que desea buscar..." style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} />
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(100,255,218,0.2)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DNI</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Nombres y Apellidos</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Celular</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>Correo / Dirección</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '15px 10px', fontWeight: 'bold', color: '#fff' }}>{cliente.dni}</td>
                <td style={{ padding: '15px 10px', fontWeight: '500' }}>{`${cliente.nombres} ${cliente.apellidos}`}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{cliente.celular}</td>
                <td style={{ padding: '15px 10px' }}>
                  <div style={{ color: '#fff' }}>{cliente.correo}</div>
                  <div style={{ color: '#8892b0', fontSize: '0.8rem', marginTop: '4px' }}>{cliente.direccion}</div>
                </td>
                <td style={{ padding: '15px 10px', display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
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

export default Clientes;
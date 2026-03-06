import React, { useState } from 'react';
import { ArrowUpToLine, Plus, Search, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Salidas = () => {
  const navigate = useNavigate();
  const [salidas] = useState([]);

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <ArrowUpToLine size={32} color="#ff4d4d" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Salidas de Inventario</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Historial de mercadería que salió del almacén por ventas o instalaciones.</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/nueva-salida')}
          style={{ background: '#1f6feb', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' }} 
        >
          <Plus size={18} /> Nueva Salida
        </button>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '20px', marginBottom: '25px', display: 'flex', gap: '20px', alignItems: 'flex-end', flexWrap: 'wrap', boxSizing: 'border-box' }}>
        
        <div style={{ flex: '1', minWidth: '150px' }}>
          <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.85rem' }}>Del</label>
          <input type="date" style={{ width: '100%', padding: '10px 15px', borderRadius: '8px', background: 'rgba(10,25,47,0.7)', border: '1px solid rgba(100,255,218,0.2)', color: '#fff', outline: 'none', colorScheme: 'dark' }} />
        </div>

        <div style={{ flex: '1', minWidth: '150px' }}>
          <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.85rem' }}>Al</label>
          <input type="date" style={{ width: '100%', padding: '10px 15px', borderRadius: '8px', background: 'rgba(10,25,47,0.7)', border: '1px solid rgba(100,255,218,0.2)', color: '#fff', outline: 'none', colorScheme: 'dark' }} />
        </div>

        <div style={{ flex: '1', minWidth: '150px' }}>
          <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.85rem' }}>Estado</label>
          <select style={{ width: '100%', padding: '11px 15px', borderRadius: '8px', background: 'rgba(10,25,47,0.7)', border: '1px solid rgba(100,255,218,0.2)', color: '#fff', outline: 'none' }} defaultValue="todos">
            <option value="todos">-- Todos --</option>
            <option value="completado">Completado</option>
            <option value="en_proceso">En Proceso</option>
            <option value="anulado">Anulado</option>
          </select>
        </div>

        <div style={{ flex: '2', minWidth: '200px' }}>
          <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.85rem' }}>Palabra clave</label>
          <input type="text" placeholder="Ingrese el documento o usuario" style={{ width: '100%', padding: '10px 15px', borderRadius: '8px', background: 'rgba(10,25,47,0.7)', border: '1px solid rgba(100,255,218,0.2)', color: '#fff', outline: 'none' }} />
        </div>

        <button style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '11px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', height: '42px', transition: '0.3s' }}>
          <Search size={18} /> Buscar
        </button>

      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(100,255,218,0.2)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>ID MOV.</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>TIPO MOVIMIENTO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>TIPO DOC.</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>N° DOCUMENTO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>FECHA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>USUARIO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>ESTADO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center' }}>DETALLE</th>
            </tr>
          </thead>
          <tbody>
            {salidas.length > 0 ? salidas.map((salida, index) => (
              <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }} className="table-row-hover">
                <td style={{ padding: '15px 10px', fontWeight: 'bold', color: '#8892b0' }}>{salida.id}</td>
                <td style={{ padding: '15px 10px', color: '#fff' }}>{salida.tipo_movimiento}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{salida.tipo_documento}</td>
                <td style={{ padding: '15px 10px', fontWeight: 'bold', color: '#fff' }}>{salida.documento_nro}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{salida.fecha}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{salida.usuario}</td>
                <td style={{ padding: '15px 10px' }}>
                  <span style={{
                    padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold',
                    background: salida.estado === 'Completado' ? 'rgba(100,255,218,0.1)' : (salida.estado === 'En Proceso' ? 'rgba(255, 193, 7, 0.1)' : 'rgba(255,77,77,0.1)'),
                    color: salida.estado === 'Completado' ? '#64ffda' : (salida.estado === 'En Proceso' ? '#ffc107' : '#ff4d4d')
                  }}>
                    {salida.estado}
                  </span>
                </td>
                <td style={{ padding: '15px 10px', display: 'flex', justifyContent: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#1f6feb' }} title="Ver Repuestos Utilizados">
                    <Eye size={20} />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="8" style={{ padding: '30px', textAlign: 'center', color: '#8892b0' }}>
                  No se registran salidas en el historial.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Salidas;
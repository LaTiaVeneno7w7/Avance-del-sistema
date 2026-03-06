import React, { useState } from 'react';
import { FileDown, Search, Users } from 'lucide-react';

const ReporteClientes = () => {
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');
  const [dniBusqueda, setDniBusqueda] = useState('');
  const [datosFiltrados, setDatosFiltrados] = useState([]);

  const handleFiltrar = () => {
    let resultado = [];
    if (fechaDesde) resultado = resultado.filter(item => item.fecha >= fechaDesde);
    if (fechaHasta) resultado = resultado.filter(item => item.fecha <= fechaHasta);
    if (dniBusqueda) resultado = resultado.filter(item => item.dni.includes(dniBusqueda));
    setDatosFiltrados(resultado);
  };

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Users size={32} color="#1f6feb" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Reporte por Cliente</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Historial de compras e instalaciones por cliente para generar PDF.</p>
          </div>
        </div>
        <button style={{ background: '#ff4d4d', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
          <FileDown size={18} /> Exportar PDF
        </button>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '20px', marginBottom: '25px', display: 'flex', gap: '20px', alignItems: 'flex-end', flexWrap: 'wrap', boxSizing: 'border-box' }}>
        <div style={{ flex: '2', minWidth: '200px' }}>
          <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.85rem' }}>DNI del Cliente</label>
          <div className="custom-input-group" style={{ margin: 0, background: 'rgba(10,25,47,0.7)' }}>
            <Search size={18} color="#8892b0" />
            <input 
              type="text" 
              placeholder="Ej. 72839422" 
              value={dniBusqueda} 
              onChange={(e) => setDniBusqueda(e.target.value)} 
              style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none', marginLeft: '10px' }} 
            />
          </div>
        </div>

        <div style={{ flex: '1', minWidth: '150px' }}>
          <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.85rem' }}>Del</label>
          <input 
            type="date" 
            value={fechaDesde} 
            onChange={(e) => setFechaDesde(e.target.value)} 
            style={{ width: '100%', padding: '10px 15px', borderRadius: '8px', background: 'rgba(10,25,47,0.7)', border: '1px solid rgba(100,255,218,0.2)', color: '#fff', outline: 'none', colorScheme: 'dark' }} 
          />
        </div>

        <div style={{ flex: '1', minWidth: '150px' }}>
          <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.85rem' }}>Al</label>
          <input 
            type="date" 
            value={fechaHasta} 
            onChange={(e) => setFechaHasta(e.target.value)} 
            style={{ width: '100%', padding: '10px 15px', borderRadius: '8px', background: 'rgba(10,25,47,0.7)', border: '1px solid rgba(100,255,218,0.2)', color: '#fff', outline: 'none', colorScheme: 'dark' }} 
          />
        </div>

        <button onClick={handleFiltrar} style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '11px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', height: '42px' }}>
          Consultar
        </button>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(100,255,218,0.5)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>FECHA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>CLIENTE</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DNI</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>SERVICIO ADQUIRIDO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DOCUMENTO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'right' }}>TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {datosFiltrados.length > 0 ? datosFiltrados.map((fila) => (
              <tr key={fila.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{fila.fecha}</td>
                <td style={{ padding: '15px 10px', color: '#fff', fontWeight: 'bold' }}>{fila.cliente}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{fila.dni}</td>
                <td style={{ padding: '15px 10px', color: '#fff' }}>{fila.servicio}</td>
                <td style={{ padding: '15px 10px', color: '#8892b0' }}>{fila.documento}</td>
                <td style={{ padding: '15px 10px', textAlign: 'right', color: '#ff4d4d', fontWeight: 'bold' }}>{fila.total}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" style={{ padding: '20px', textAlign: 'center', color: '#ff4d4d' }}>
                  No se encontraron compras en esas fechas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReporteClientes;
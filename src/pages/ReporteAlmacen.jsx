import React, { useState } from 'react';
import { FileText, FileDown, Filter, ArrowUpCircle, ArrowDownCircle, AlertCircle, Search } from 'lucide-react';

const ReporteAlmacen = () => {
  const [movimientos] = useState([]);

  const totalEntradas = movimientos
    .filter(m => m.tipo === 'Entrada' && m.estado === 'Completado')
    .reduce((acc, curr) => acc + curr.monto, 0);
    
  const totalSalidas = movimientos
    .filter(m => m.tipo === 'Salida' && m.estado === 'Completado')
    .reduce((acc, curr) => acc + curr.monto, 0);

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%', animation: 'fadeIn 0.5s ease-in-out' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <FileText size={32} color="#64ffda" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Reporte General de Almacén</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Historial unificado de entradas y salidas de Mecánica Jhans.</p>
          </div>
        </div>
        
        <button style={{ background: '#ff4d4d', color: '#fff', border: 'none', padding: '12px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'transform 0.2s ease' }}>
          <FileDown size={18} /> Exportar Reporte PDF
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="navy-glass-card" style={{ padding: '25px', borderLeft: '4px solid #1f6feb' }}>
          <p style={{ color: '#8892b0', margin: 0, fontSize: '0.9rem' }}>INVERSIÓN EN REPUESTOS (ENTRADAS)</p>
          <h3 style={{ color: '#fff', fontSize: '2rem', margin: '10px 0' }}>S/ {totalEntradas.toLocaleString()}</h3>
          <span style={{ color: '#8892b0', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <ArrowDownCircle size={14} color="#1f6feb" /> Movimientos completados con éxito
          </span>
        </div>
        <div className="navy-glass-card" style={{ padding: '25px', borderLeft: '4px solid #64ffda' }}>
          <p style={{ color: '#8892b0', margin: 0, fontSize: '0.9rem' }}>GANANCIA POR REPUESTOS (SALIDAS)</p>
          <h3 style={{ color: '#fff', fontSize: '2rem', margin: '10px 0' }}>S/ {totalSalidas.toLocaleString()}</h3>
          <span style={{ color: '#8892b0', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <ArrowUpCircle size={14} color="#64ffda" /> Ventas e instalaciones finalizadas
          </span>
        </div>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
          <div className="custom-input-group" style={{ margin: 0, flex: 2, minWidth: '300px' }}>
            <Search size={18} color="#8892b0" />
            <input type="text" placeholder="Buscar por documento o detalle del repuesto..." style={{ width: '100%', border: 'none', background: 'transparent', color: '#fff', outline: 'none' }} />
          </div>
          <div className="custom-input-group" style={{ margin: 0, flex: 1 }}>
            <Filter size={18} color="#8892b0" />
            <select style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%' }}>
              <option value="">Todos los Estados</option>
              <option value="Completado">Completado</option>
              <option value="Cancelado">Cancelado</option>
              <option value="Rechazado">Rechazado</option>
            </select>
          </div>
          <div className="custom-input-group" style={{ margin: 0, flex: 1 }}>
            <input type="date" style={{ background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', colorScheme: 'dark' }} />
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(100,255,218,0.3)', background: 'rgba(10,25,47,0.4)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>FECHA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>TIPO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DOCUMENTO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>DETALLE / REPUESTO</th>
              <th style={{ padding: '15px 10px', color: '#64ffda' }}>MARCA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'right' }}>MONTO TOTAL</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', textAlign: 'center' }}>ESTADO</th>
            </tr>
          </thead>
          <tbody>
            {movimientos.map((m) => (
              <tr key={m.id} className="table-row-hover" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s ease' }}>
                <td style={{ padding: '18px 10px', color: '#8892b0' }}>{m.fecha}</td>
                <td style={{ padding: '18px 10px' }}>
                  <span style={{ 
                    display: 'flex', alignItems: 'center', gap: '5px', 
                    color: m.tipo === 'Entrada' ? '#1f6feb' : '#ff4d4d',
                    fontWeight: 'bold', fontSize: '0.9rem'
                  }}>
                    {m.tipo === 'Entrada' ? <ArrowDownCircle size={14}/> : <ArrowUpCircle size={14}/>}
                    {m.tipo.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '18px 10px', color: '#fff', fontWeight: 'bold' }}>{m.documento}</td>
                <td style={{ padding: '18px 10px', color: '#ccd6f6' }}>{m.detalle}</td>
                <td style={{ padding: '18px 10px', color: '#8892b0' }}>{m.marca}</td>
                <td style={{ padding: '18px 10px', textAlign: 'right', fontWeight: 'bold', color: '#fff' }}>
                  S/ {m.monto.toFixed(2)}
                </td>
                <td style={{ padding: '18px 10px', textAlign: 'center' }}>
                  <span style={{
                    padding: '5px 12px', borderRadius: '5px', fontSize: '0.75rem', fontWeight: 'bold',
                    background: 
                      m.estado === 'Completado' ? 'rgba(100,255,218,0.1)' : 
                      m.estado === 'Cancelado' ? 'rgba(255,174,0,0.1)' : 'rgba(255,77,77,0.1)',
                    color: 
                      m.estado === 'Completado' ? '#64ffda' : 
                      m.estado === 'Cancelado' ? '#ffae00' : '#ff4d4d'
                  }}>
                    {m.estado.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#8892b0', fontSize: '0.85rem' }}>
        <AlertCircle size={16} color="#64ffda" />
        <span>Reporte generado para control interno. Los movimientos marcados como <b>Cancelado</b> o <b>Rechazado</b> no afectan el balance de caja ni el stock físico.</span>
      </div>

    </div>
  );
};

export default ReporteAlmacen;
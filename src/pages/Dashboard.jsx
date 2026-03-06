import React, { useState, useEffect } from 'react';
import { Package, AlertTriangle, CheckCircle, TrendingUp, Clock, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [fechaHora, setFechaHora] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setFechaHora(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fechaFormateada = fechaHora.toLocaleDateString('es-PE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const horaFormateada = fechaHora.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', background: 'rgba(17, 34, 64, 0.7)', padding: '15px 25px', borderRadius: '15px', border: '1px solid rgba(100, 255, 218, 0.15)', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
        <div>
          <h2 style={{ color: '#fff', margin: '0 0 5px 0', fontSize: '1.5rem' }}>Panel de Control Principal</h2>
          <div style={{ display: 'flex', gap: '20px', color: '#8892b0', fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={16} color="#64ffda" /> {fechaFormateada}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Clock size={16} color="#64ffda" /> {horaFormateada}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div className="navy-glass-card" onClick={() => navigate('/kits-gnv')} style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer' }}>
          <div style={{ background: 'rgba(100, 255, 218, 0.1)', padding: '15px', borderRadius: '12px', color: '#64ffda' }}><Package size={28} /></div>
          <div>
            <p style={{ color: '#8892b0', margin: '0 0 5px 0', fontSize: '0.9rem' }}>Kits GNV en Stock</p>
            <h3 style={{ color: '#fff', margin: 0, fontSize: '1.8rem' }}>0</h3>
          </div>
        </div>

        <div className="navy-glass-card" onClick={() => navigate('/stock-critico')} style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer' }}>
          <div style={{ background: 'rgba(255, 77, 77, 0.1)', padding: '15px', borderRadius: '12px', color: '#ff4d4d' }}><AlertTriangle size={28} /></div>
          <div>
            <p style={{ color: '#8892b0', margin: '0 0 5px 0', fontSize: '0.9rem' }}>Stock Crítico</p>
            <h3 style={{ color: '#fff', margin: 0, fontSize: '1.8rem' }}>0</h3>
          </div>
        </div>

        <div className="navy-glass-card" onClick={() => navigate('/instalaciones-mes')} style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer' }}>
          <div style={{ background: 'rgba(31, 111, 235, 0.1)', padding: '15px', borderRadius: '12px', color: '#1f6feb' }}><CheckCircle size={28} /></div>
          <div>
            <p style={{ color: '#8892b0', margin: '0 0 5px 0', fontSize: '0.9rem' }}>Instalaciones Mes</p>
            <h3 style={{ color: '#fff', margin: 0, fontSize: '1.8rem' }}>0</h3>
          </div>
        </div>

        <div className="navy-glass-card" style={{ padding: '25px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ background: 'rgba(100, 255, 218, 0.1)', padding: '15px', borderRadius: '12px', color: '#64ffda' }}><TrendingUp size={28} /></div>
          <div>
            <p style={{ color: '#8892b0', margin: '0 0 5px 0', fontSize: '0.9rem' }}>Eficiencia</p>
            <h3 style={{ color: '#fff', margin: 0, fontSize: '1.8rem' }}>0%</h3>
          </div>
        </div>
      </div>

      <div className="navy-glass-card" style={{ width: '100%', maxWidth: '100%', padding: '30px', boxSizing: 'border-box' }}>
        <h3 style={{ color: '#64ffda', marginTop: 0, marginBottom: '25px', borderBottom: '1px solid rgba(100,255,218,0.2)', paddingBottom: '15px' }}>
          Últimas Instalaciones (Trazabilidad Placa-Kit)
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#ccd6f6', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(100, 255, 218, 0.3)' }}>
              <th style={{ padding: '15px 10px', color: '#64ffda', fontSize: '0.9rem' }}>PLACA</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', fontSize: '0.9rem' }}>CLIENTE (DNI)</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', fontSize: '0.9rem' }}>SERIE KIT / DOC</th>
              <th style={{ padding: '15px 10px', color: '#64ffda', fontSize: '0.9rem' }}>ESTADO</th>
            </tr>
          </thead>
          <tbody>
            {/* Los datos se cargarán dinámicamente desde el backend */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
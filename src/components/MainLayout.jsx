import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ClipboardList, LogOut, User, ChevronDown, ChevronUp, CircleDot, FileText } from 'lucide-react';

const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isInventarioOpen, setIsInventarioOpen] = useState(false);
  const [isMovimientosOpen, setIsMovimientosOpen] = useState(false);
  const [isReportesOpen, setIsReportesOpen] = useState(false);

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#0a192f' }}>
      <aside style={{
        width: '260px',
        background: 'rgba(17, 34, 64, 0.8)',
        borderRight: '1px solid rgba(100, 255, 218, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px'
      }}>
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h2 style={{ color: '#64ffda', fontSize: '1.2rem', letterSpacing: '2px' }}>JHANS S.A.C.</h2>
          <p style={{ color: '#8892b0', fontSize: '0.7rem' }}>SISTEMA DE INVENTARIO</p>
        </div>

        <nav style={{ flex: 1, overflowY: 'auto' }}>
          <button 
            onClick={() => navigate('/dashboard')} 
            className={`nav-btn ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard size={20} /> Dashboard
          </button>

          <button 
            onClick={() => setIsInventarioOpen(!isInventarioOpen)} 
            className="nav-btn"
            style={{ justifyContent: 'space-between' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <Package size={20} /> Inventario
            </div>
            {isInventarioOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          <div className={`submenu-container ${isInventarioOpen ? 'open' : ''}`}>
            <button className="submenu-btn" onClick={() => navigate('/repuestos')}><CircleDot size={12}/> Repuestos</button>
            <button className="submenu-btn" onClick={() => navigate('/marcas-autos')}><CircleDot size={12}/> Marca Auto</button>
            <button className="submenu-btn" onClick={() => navigate('/marcas-repuestos')}><CircleDot size={12}/> Marca Repuesto</button>
            <button className="submenu-btn" onClick={() => navigate('/autos')}><CircleDot size={12}/> Autos</button>
            <button className="submenu-btn" onClick={() => navigate('/categorias')}><CircleDot size={12}/> Categorías</button>
            <button className="submenu-btn" onClick={() => navigate('/usuarios')}><CircleDot size={12}/> Usuarios</button>
            <button className="submenu-btn" onClick={() => navigate('/clientes')}><CircleDot size={12}/> Clientes</button>
          </div>

          <button 
            onClick={() => setIsMovimientosOpen(!isMovimientosOpen)} 
            className="nav-btn" 
            style={{ justifyContent: 'space-between', marginTop: '5px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <ClipboardList size={20} /> Movimientos
            </div>
            {isMovimientosOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          <div className={`submenu-container ${isMovimientosOpen ? 'open' : ''}`}>
            <button className="submenu-btn" onClick={() => navigate('/entradas')}><CircleDot size={12}/> Entradas</button>
            <button className="submenu-btn" onClick={() => navigate('/salidas')}><CircleDot size={12}/> Salidas</button>
          </div>

          <button 
            onClick={() => setIsReportesOpen(!isReportesOpen)} 
            className="nav-btn" 
            style={{ justifyContent: 'space-between', marginTop: '5px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <FileText size={20} /> Reportes
            </div>
            {isReportesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          <div className={`submenu-container ${isReportesOpen ? 'open' : ''}`}>
            <button className="submenu-btn" onClick={() => navigate('/reporte-almacen')}><CircleDot size={12}/> De Almacén</button>
            <button className="submenu-btn" onClick={() => navigate('/reporte-autos')}><CircleDot size={12}/> Por Auto</button>
            <button className="submenu-btn" onClick={() => navigate('/reporte-clientes')}><CircleDot size={12}/> Por Cliente</button>
          </div>
        </nav>

        <button onClick={() => navigate('/')} className="nav-btn logout" style={{ marginTop: '20px' }}>
          <LogOut size={20} /> Cerrar Sesión
        </button>
      </aside>

      <main style={{ flex: 1, overflowY: 'auto', padding: '40px' }}>
        <header style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ccd6f6' }}>
            <span>Admin Jhans</span>
            <div style={{ background: '#64ffda', padding: '5px', borderRadius: '50%', color: '#0a192f' }}>
              <User size={18} />
            </div>
          </div>
        </header>
        
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
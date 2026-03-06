import React from 'react';
import { ArrowLeft, Save, X, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NuevoCliente = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="repuestos-container">
      
      <div style={{ maxWidth: '900px', width: '100%', margin: '0 auto' }}>
        
        <button 
          onClick={() => navigate('/clientes')} 
          style={{ background: 'transparent', border: 'none', color: '#8892b0', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px', padding: 0 }}
        >
          <ArrowLeft size={18} /> Volver a Clientes
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
          <UserPlus size={32} color="#1f6feb" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Registrar Nuevo Cliente</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Agrega los datos de contacto del dueño del vehículo.</p>
          </div>
        </div>

        <div style={{ background: 'rgba(17, 34, 64, 0.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(100, 255, 218, 0.1)', borderRadius: '15px', padding: '40px', width: '100%', boxSizing: 'border-box' }}>
          <form onSubmit={handleSubmit}>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              
              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Nombres Completos</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Nombres" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Apellidos Completos</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Apellidos" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>DNI / Carnet Ext.</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Número de documento" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Celular / Teléfono</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Número de contacto" required style={{ width: '100%' }} />
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Correo Electrónico (Opcional)</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="email" placeholder="correo@ejemplo.com" style={{ width: '100%' }} />
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Dirección Completa</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Dirección de residencia" required style={{ width: '100%' }} />
                </div>
              </div>

            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '40px' }}>
              <button 
                type="button" 
                onClick={() => navigate('/clientes')}
                style={{ background: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '12px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <X size={18} /> Cancelar
              </button>

              <button 
                type="submit" 
                style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '12px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <Save size={18} /> Guardar Cliente
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default NuevoCliente;
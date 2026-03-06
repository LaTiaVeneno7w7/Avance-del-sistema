import React from 'react';
import { ArrowLeft, Save, X, PackagePlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NuevoRepuesto = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      
      <div style={{ maxWidth: '900px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
          <button 
            onClick={() => navigate('/repuestos')} 
            style={{ display: 'flex', alignItems: 'center', gap: '8px', border: 'none', background: 'transparent', color: '#8892b0', cursor: 'pointer', padding: 0, width: 'fit-content' }}
          >
            <ArrowLeft size={18} /> Volver a Repuestos
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <PackagePlus size={32} color="#1f6feb" />
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Registrar Nuevo Repuesto</h2>
          </div>
          <p style={{ color: '#8892b0', margin: 0 }}>Ingresa un nuevo producto al almacén físico de Mecánica Jhans.</p>
        </div>

        <div className="navy-glass-card" style={{ padding: '30px', borderRadius: '15px', width: '100%', maxWidth: '900px', boxSizing: 'border-box' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleSubmit}>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#64ffda', fontSize: '0.9rem' }}>ID Sistema</label>
                <div className="custom-input-group" style={{ margin: 0, background: 'rgba(255,255,255,0.02)' }}>
                  <input type="text" placeholder="Auto-generado" disabled style={{ width: '100%', color: '#8892b0', cursor: 'not-allowed' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#64ffda', fontSize: '0.9rem' }}>Código del Repuesto</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Ej: KGNV-001" required style={{ width: '100%', textTransform: 'uppercase' }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Nombre / Descripción del Repuesto</label>
              <div className="custom-input-group" style={{ margin: 0 }}>
                <input type="text" placeholder="Nombre exacto del producto" required style={{ width: '100%' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Categoría</label>
                <select style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} required defaultValue="">
                  <option value="" disabled>Seleccione categoría...</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Marca / Fabricante</label>
                <select style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} required defaultValue="">
                  <option value="" disabled>Seleccione marca...</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Costo (S/)</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="number" step="0.01" placeholder="0.00" required style={{ width: '100%' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Ubicación en Almacén</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Ej: Pasillo A-2" style={{ width: '100%' }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#64ffda', fontSize: '0.9rem' }}>Stock Inicial</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="number" placeholder="0" required style={{ width: '100%' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: '#ff4d4d', fontSize: '0.9rem' }}>Stock Mínimo (Alerta)</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="number" placeholder="Limite para avisar" required style={{ width: '100%' }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ color: '#8892b0', fontSize: '0.9rem' }}>Observaciones</label>
              <textarea 
                placeholder="Detalles adicionales o compatibilidades..." 
                style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none', resize: 'vertical' }} 
                rows="3"
              ></textarea>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '20px' }}>
              <button 
                type="button" 
                onClick={() => navigate('/repuestos')}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <X size={18} /> Cancelar
              </button>
              
              <button 
                type="submit" 
                style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#64ffda', color: '#0a192f', border: 'none', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <Save size={18} /> Guardar Repuesto
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default NuevoRepuesto;
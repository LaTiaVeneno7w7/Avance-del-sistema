import React from 'react';
import { ArrowLeft, Save, X, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NuevaCategoria = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="repuestos-container">
      
      <div style={{ maxWidth: '900px', width: '100%', margin: '0 auto' }}>
        
        <button 
          onClick={() => navigate('/categorias')} 
          style={{ background: 'transparent', border: 'none', color: '#8892b0', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px', padding: 0 }}
        >
          <ArrowLeft size={18} /> Volver a Categorías
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
          <Layers size={32} color="#1f6feb" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Registrar Nueva Categoría</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Define un nuevo grupo para organizar tus repuestos e inventario.</p>
          </div>
        </div>

        <div className="navy-glass-card" style={{ maxWidth: '100%', padding: '40px', boxSizing: 'border-box' }}>
          <form onSubmit={handleSubmit}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#64ffda', marginBottom: '8px', fontSize: '0.9rem' }}>ID de Categoría</label>
                <div className="custom-input-group" style={{ margin: 0, background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }}>
                  <input type="text" value="Generado automáticamente" disabled style={{ color: '#8892b0', cursor: 'not-allowed', width: '100%' }} />
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Nombre de la Categoría</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Coloque el nombre de la categoría" required style={{ width: '100%' }} />
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Estado inicial</label>
                <select 
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} 
                  defaultValue="activo"
                >
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                </select>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Descripción / Observaciones</label>
                <textarea 
                  placeholder="Coloque una breve descripción del grupo de repuestos" 
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none', minHeight: '120px', resize: 'vertical', fontFamily: 'inherit' }}
                ></textarea>
              </div>

            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '40px' }}>
              <button 
                type="button" 
                onClick={() => navigate('/categorias')}
                style={{ background: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '12px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <X size={18} /> Cancelar
              </button>

              <button 
                type="submit" 
                style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '12px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <Save size={18} /> Guardar Categoría
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default NuevaCategoria;
import React from 'react';
import { ArrowLeft, Save, X, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NuevoUsuario = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica para guardar el usuario
  };

  return (
    <div className="repuestos-container" style={{ padding: '40px', width: '100%' }}>
      
      <div style={{ maxWidth: '900px', width: '100%', margin: '0 auto' }}>
        
        <button 
          onClick={() => navigate('/usuarios')} 
          style={{ background: 'transparent', border: 'none', color: '#8892b0', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '20px', padding: 0 }}
        >
          <ArrowLeft size={18} /> Volver a Usuarios
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
          <UserPlus size={32} color="#1f6feb" />
          <div>
            <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: 0 }}>Registrar Nuevo Usuario</h2>
            <p style={{ color: '#8892b0', margin: 0 }}>Completa los datos para dar acceso a un nuevo trabajador al sistema.</p>
          </div>
        </div>

        <div className="navy-glass-card" style={{ maxWidth: '100%', padding: '40px', borderRadius: '15px', boxSizing: 'border-box' }}>
          <form onSubmit={handleSubmit}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#64ffda', marginBottom: '8px', fontSize: '0.9rem' }}>ID Técnico / Usuario</label>
                <div className="custom-input-group" style={{ margin: 0, background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }}>
                  <input type="text" placeholder="Generado automáticamente" disabled style={{ color: '#8892b0', cursor: 'not-allowed', width: '100%' }} />
                </div>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Nombres Completos</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Ej: Roberto Carlos" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Apellido Paterno</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Paterno" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Apellido Materno</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Materno" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>DNI</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="8 dígitos" maxLength="8" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Celular</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="9 dígitos" maxLength="9" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Correo Electrónico</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="email" placeholder="usuario@taller.com" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Dirección</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Dirección de domicilio" style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#64ffda', marginBottom: '8px', fontSize: '0.9rem' }}>Nombre de Usuario</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="text" placeholder="Ej: r.perez" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#64ffda', marginBottom: '8px', fontSize: '0.9rem' }}>Contraseña</label>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <input type="password" placeholder="••••••••" required style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Rol en el Sistema</label>
                <select style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} required defaultValue="">
                  <option value="" disabled>Selecciona un rol...</option>
                  <option value="tecnico">Personal Técnico</option>
                  <option value="jefe">Jefe de Taller</option>
                  <option value="administrador">Administrador</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Estado</label>
                <select style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none' }} defaultValue="activo">
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                </select>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', color: '#8892b0', marginBottom: '8px', fontSize: '0.9rem' }}>Observaciones</label>
                <textarea 
                  placeholder="Detalles adicionales, especialidad o turnos..." 
                  style={{ width: '100%', padding: '14px 18px', borderRadius: '10px', background: 'rgba(10, 25, 47, 0.7)', color: '#fff', border: '1px solid rgba(100, 255, 218, 0.2)', outline: 'none', minHeight: '100px', resize: 'vertical' }}
                ></textarea>
              </div>

            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '40px' }}>
              <button 
                type="button" 
                onClick={() => navigate('/usuarios')}
                style={{ background: 'transparent', color: '#ff4d4d', border: '1px solid #ff4d4d', padding: '12px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <X size={18} /> Cancelar
              </button>

              <button 
                type="submit" 
                style={{ background: '#64ffda', color: '#0a192f', border: 'none', padding: '12px 25px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <Save size={18} /> Guardar Usuario
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default NuevoUsuario;
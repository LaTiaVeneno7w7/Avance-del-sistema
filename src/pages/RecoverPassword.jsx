import React, { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';

const RecoverPassword = ({ onBack }) => {
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación de envío: Aquí integrarás el endpoint de Spring Boot /auth/recover
    setEmailSent(true);
  };

  return (
    <div className="login-navy-screen">
      {/* Fondo animado (Slideshow reutilizado) */}
      <div className="slideshow-background">
        <div className="slide slide-1"></div>
        <div className="slide slide-2"></div>
        <div className="slide slide-3"></div>
        <div className="overlay-navy"></div>
      </div>

      <div className="login-flex-container" style={{ justifyContent: 'center' }}>
        
        {/* Tarjeta de Vidrio */}
        <div className="navy-glass-card" style={{ maxWidth: '450px', width: '100%', padding: '40px' }}>
          
          {!emailSent ? (
            <>
              <h2 style={{ color: '#fff', textAlign: 'center', marginBottom: '10px' }}>Recuperar Acceso</h2>
              <p className="card-subtitle" style={{ textAlign: 'center', color: '#8892b0', fontSize: '0.9rem', marginBottom: '30px' }}>
                INGRESA TU CORREO PARA RESTABLECER TU CONTRASEÑA
              </p>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="custom-input-group" style={{ margin: 0 }}>
                  <Mail size={18} color="#64ffda" />
                  <input 
                    type="email" 
                    placeholder="Correo electrónico corporativo" 
                    required 
                    style={{ width: '100%' }}
                  />
                </div>

                <button type="submit" className="btn-main-navy">
                  ENVIAR INSTRUCCIONES
                </button>
              </form>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '10px 0' }}>
              <CheckCircle size={64} color="#64ffda" style={{ margin: '0 auto 20px' }} />
              <h3 style={{ color: '#fff', marginBottom: '15px' }}>¡Correo Enviado!</h3>
              <p style={{ color: '#8892b0', lineHeight: '1.6', fontSize: '0.95rem' }}>
                Si el correo está registrado en **Mecánica Jhans**, recibirás un enlace para restablecer tu contraseña en breve.
              </p>
            </div>
          )}

          {/* Enlace para regresar */}
          <button 
            onClick={onBack} 
            className="forgot-link" 
            style={{ 
              background: 'none', 
              border: 'none', 
              marginTop: '35px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '10px',
              width: '100%',
              cursor: 'pointer',
              color: '#64ffda',
              fontSize: '0.9rem',
              fontWeight: '500'
            }}
          >
            <ArrowLeft size={16} /> Volver al Inicio de Sesión
          </button>

        </div>
      </div>
    </div>
  );
};

export default RecoverPassword;
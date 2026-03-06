import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Facebook } from 'lucide-react';

const Login = () => { 
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="login-navy-screen">
      
      <div className="slideshow-background">
        <div className="slide slide-1"></div>
        <div className="slide slide-2"></div>
        <div className="slide slide-3"></div>
        <div className="overlay-navy"></div>
      </div>

      <div className="login-flex-container">
        
        <div className="info-column">
          <h1 className="brand-title">CONVERSIONES <br /> <span>JHANS S.A.C.</span></h1>
          <p className="brand-description">
            Símbolo de garantía y seguridad en conversiones a gas GLP-GNV con más de 14 años de experiencia en el mercado nacional.
          </p>
          <div className="social-box">
            <Facebook size={24} className="social-icon" />
            <span className="tiktok-svg">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                 <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
               </svg>
            </span>
          </div>
        </div>

        <div className="form-column">
          <div className="navy-glass-card">
            <h2>Iniciar Sesión</h2>
            <p className="card-subtitle">SISTEMA ADMINISTRATIVO</p>

            <form onSubmit={handleSubmit}>
              <div className="custom-input-group">
                <User size={18} color="#64ffda" />
                <input type="text" placeholder="Usuario" required />
              </div>

              <div className="custom-input-group">
                <Lock size={18} color="#64ffda" />
                <input type="password" placeholder="Contraseña" required />
              </div>

              <a 
                href="#" 
                className="forgot-link"
                onClick={(e) => { 
                  e.preventDefault(); 
                  navigate('/recuperar'); 
                }}
              >
                ¿Olvidaste tu contraseña?
              </a>

              <button type="submit" className="btn-main-navy">
                INGRESAR AL SISTEMA
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
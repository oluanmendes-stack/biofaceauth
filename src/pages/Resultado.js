import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Resultado() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('resultado');
  const [searchTerm, setSearchTerm] = useState('');

  // Dados mockados de fotos encontradas
  const fotos = [
    { id: 1, nome: 'Foto 1', evento: 'Maratona Verão 2024', confianca: 98, imagem: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&h=300&fit=crop' },
    { id: 2, nome: 'Foto 2', evento: 'Maratona Verão 2024', confianca: 95, imagem: 'https://images.unsplash.com/photo-1552674605-5defe6aa44bb?w=300&h=300&fit=crop' },
    { id: 3, nome: 'Foto 3', evento: 'Meia Maratona 2024', confianca: 92, imagem: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=300&h=300&fit=crop' },
    { id: 4, nome: 'Foto 4', evento: 'Corrida 10K', confianca: 89, imagem: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=300&fit=crop' },
    { id: 5, nome: 'Foto 5', evento: 'Corrida 10K', confianca: 87, imagem: 'https://images.unsplash.com/photo-1552672260-c5daa8be2b4f?w=300&h=300&fit=crop' },
    { id: 6, nome: 'Foto 6', evento: 'Corrida 5K', confianca: 94, imagem: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=300&h=300&fit=crop' },
  ];

  const handleNavClick = (navItem) => {
    setActiveNav(navItem);
    switch(navItem) {
      case 'home':
        navigate('/home');
        break;
      case 'autenticacao':
        navigate('/autenticacao');
        break;
      case 'perfil':
        navigate('/perfil');
        break;
      default:
        break;
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <div className="upload-header-logo">
          <img src="/logo.webp" alt="BioFace" className="header-logo-small" />
        </div>
        <div className="upload-header-title">Minha Galeria</div>
        <button className="header-icon-btn" title="Filtros">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
        </button>
      </div>

      <div className="upload-content">
        <div className="search-container">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Buscar Fotos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="fotos-gallery-grid">
          {fotos.map((foto) => (
            <div key={foto.id} className="foto-gallery-card">
              <div className="foto-image-wrapper">
                <img src={foto.imagem} alt={foto.nome} className="foto-image" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bottom-nav">
        <div
          className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}
          onClick={() => handleNavClick('home')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <div>Home</div>
        </div>
        <div
          className={`nav-item ${activeNav === 'autenticacao' ? 'active' : ''}`}
          onClick={() => handleNavClick('autenticacao')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <div>Facial</div>
        </div>
        <div
          className={`nav-item ${activeNav === 'resultado' ? 'active' : ''}`}
          onClick={() => handleNavClick('resultado')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>
          <div>Fotos</div>
        </div>
        <div
          className={`nav-item ${activeNav === 'perfil' ? 'active' : ''}`}
          onClick={() => handleNavClick('perfil')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <div>Perfil</div>
        </div>
      </div>
    </div>
  );
}

export default Resultado;

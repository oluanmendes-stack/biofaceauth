import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EnviarFotos() {
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState('maratona-verao');
  const uploadProgress = 75;
  const [activeNav, setActiveNav] = useState('enviar');
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    // Handle file drop
    console.log('Files dropped:', e.dataTransfer.files);
  };

  const handleUploadClick = () => {
    // Trigger file input
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.multiple = true;
    fileInput.accept = 'image/*';
    fileInput.click();
  };

  const handleNavClick = (navItem) => {
    setActiveNav(navItem);
    if (navItem === 'home') {
      navigate('/');
    }
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <button className="header-icon-btn" title="Menu">☰</button>
        <div className="upload-header-title">Enviar Fotos</div>
        <button className="header-icon-btn" title="Upload"></button>
      </div>

      <div className="upload-content">
        <div className="upload-section-title">Enviar novas fotos</div>
        <div className="upload-section-subtitle">Compartilhe seus melhores registros</div>

        <div className="form-group" style={{ marginBottom: '24px' }}>
          <label style={{ gap: '8px', marginBottom: '8px' }}>
            <span className="form-group-icon"></span>
            Evento
          </label>
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="event-select"
          >
            <option value="maratona-verao">Maratona de Verão</option>
            <option value="meia-maratona">Meia Maratona</option>
            <option value="corrida-10k">Corrida 10K</option>
            <option value="corrida-5k">Corrida 5K</option>
          </select>
        </div>

        <div
          className={`upload-area ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleUploadClick}
        >
          <div className="upload-area-icon"></div>
          <div className="upload-area-text">Toque para selecionar fotos</div>
          <div className="upload-area-hint">ou arraste e solte suas fotos aqui</div>
        </div>

        <div className="progress-section">
          <div className="progress-title">Progresso do envio</div>
          <div className="progress-info">
            <span>Enviando 15 de 20 fotos...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${uploadProgress}%` }}></div>
          </div>
          <div className="progress-info" style={{ marginTop: '8px', marginBottom: '0' }}>
            <span style={{ fontSize: '12px', color: '#999' }}>Não feche o aplicativo durante o envio.</span>
          </div>
        </div>

        <div className="warning-box">
          <div className="warning-icon">✓</div>
          <div className="warning-text">
            <h4>Seus arquivos estão seguros</h4>
            <p>Fotos originais são preservadas com qualidade máxima.</p>
          </div>
        </div>
      </div>

      <div className="bottom-nav">
        <div
          className={`nav-item ${activeNav === 'eventos' ? 'active' : ''}`}
          onClick={() => handleNavClick('eventos')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <div>Eventos</div>
        </div>
        <div
          className={`nav-item ${activeNav === 'fotos' ? 'active' : ''}`}
          onClick={() => handleNavClick('fotos')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>
          <div>Fotos</div>
        </div>
        <div
          className={`nav-item ${activeNav === 'enviar' ? 'active' : ''}`}
          onClick={() => handleNavClick('enviar')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
          <div>Enviar</div>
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

export default EnviarFotos;

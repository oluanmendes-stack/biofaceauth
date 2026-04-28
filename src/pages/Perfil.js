import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Perfil() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('perfil');
  const [userData, setUserData] = useState({
    nome: 'João Silva',
    email: 'joao@exemplo.com',
    cpf: '123.456.789-00',
    portfolio: 'https://exemplo.com',
    dataCadastro: '2024-01-15',
    status: 'Verificado'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userData);

  const handleNavClick = (navItem) => {
    setActiveNav(navItem);
    switch(navItem) {
      case 'home':
        navigate('/home');
        break;
      case 'autenticacao':
        navigate('/autenticacao');
        break;
      case 'resultado':
        navigate('/resultado');
        break;
      default:
        break;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    setUserData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(userData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-header-logo">
          <img src="/logo.webp" alt="BioFace" className="header-logo-small" />
        </div>
        <div className="profile-header-title">Meu Perfil</div>
        <button className="header-icon-btn" onClick={handleLogout} title="Sair">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 8 20 12 16 16"></polyline>
            <line x1="12" y1="12" x2="20" y2="12"></line>
          </svg>
        </button>
      </div>

      <div className="profile-content">
        <div className="upload-section-title">Dados da Conta</div>
        <div className="upload-section-subtitle">Gerenciar informações pessoais</div>

        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-status">
              <span className={`status-badge ${userData.status.toLowerCase()}`}>
                {userData.status}
              </span>
            </div>

            {!isEditing ? (
              <div className="profile-view">
                <div className="profile-field">
                  <label>Nome Completo</label>
                  <p>{userData.nome}</p>
                </div>
                <div className="profile-field">
                  <label>E-mail</label>
                  <p>{userData.email}</p>
                </div>
                <div className="profile-field">
                  <label>CPF/CNPJ</label>
                  <p>{userData.cpf}</p>
                </div>
                <div className="profile-field">
                  <label>Portfólio</label>
                  <p>{userData.portfolio}</p>
                </div>
                <div className="profile-field">
                  <label>Data de Cadastro</label>
                  <p>{userData.dataCadastro}</p>
                </div>
                <button 
                  className="btn-primary"
                  onClick={() => setIsEditing(true)}
                  style={{ marginTop: '24px' }}
                >
                  Editar Perfil
                </button>
              </div>
            ) : (
              <form className="profile-form">
                <div className="form-group">
                  <label>Nome Completo</label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>E-mail</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>CPF/CNPJ</label>
                  <input
                    type="text"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Portfólio</label>
                  <input
                    type="url"
                    name="portfolio"
                    value={formData.portfolio}
                    onChange={handleChange}
                  />
                </div>
                <div className="profile-buttons">
                  <button 
                    type="button"
                    className="btn-primary"
                    onClick={handleSave}
                  >
                    Salvar Alterações
                  </button>
                  <button 
                    type="button"
                    className="btn-secondary"
                    onClick={handleCancel}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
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

export default Perfil;

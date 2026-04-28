import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CadastroFotografo() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    cpf: '',
    email: '',
    portfolio: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would normally send data to backend
    console.log('Form data:', formData);
    // Navigate to upload page
    navigate('/upload');
  };

  const handleLoginClick = () => {
    // Navigate to login page (to be implemented)
    console.log('Navigate to login');
  };

  return (
    <div className="cadastro-page">
      <div className="cadastro-header">
        <div className="cadastro-header-content">
          <div className="cadastro-header-text">
            <h1 className="cadastro-title">Crie sua conta</h1>
            <p className="cadastro-subtitle">E comece a verificar sua identidade</p>
          </div>
        </div>
      </div>

      <div className="form-container">
        <div className="form-header">
          <div className="form-header-text">
            <h2>Cadastro de Usuário</h2>
            <p>Preencha os dados abaixo para criar sua conta.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              Nome Completo
            </label>
            <input
              type="text"
              name="name"
              placeholder="Seu nome completo"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              CPF/CNPJ
            </label>
            <input
              type="text"
              name="cpf"
              placeholder="000.000.000-00"
              value={formData.cpf}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              E-mail
            </label>
            <input
              type="email"
              name="email"
              placeholder="seu.email@exemplo.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Portfólio
            </label>
            <input
              type="url"
              name="portfolio"
              placeholder="Link para seu site ou redes sociais com seu trabalho"
              value={formData.portfolio}
              onChange={handleChange}
            />
          </div>

          <div className="form-group password-toggle">
            <label>
              Senha
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Crie uma senha forte"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>

          <div className="terms-text">
            Ao criar sua conta, você concorda com nossos <a href="#terms">Termos de Uso e Política de Privacidade</a>.
          </div>

          <button type="submit" className="btn-primary">
            Criar Conta
          </button>
        </form>

        <div className="login-link-section">
          <p>Já tem uma conta? <a href="#login" onClick={(e) => { e.preventDefault(); handleLoginClick(); }}>Fazer login</a></p>
        </div>
      </div>
    </div>
  );
}

export default CadastroFotografo;

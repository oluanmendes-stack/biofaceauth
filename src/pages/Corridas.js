import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Corridas() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('corridas');
  const [expandedCategory, setExpandedCategory] = useState(null);

  // Dados mockados de corridas
  const corridasParticipando = {
    proximas: [
      { 
        id: 1, 
        nome: 'Maratona da Cidade 2024', 
        data: '2024-05-15',
        local: 'Centro da Cidade',
        distancia: '42 km',
        categoria: 'Maratona',
        status: 'Confirmado'
      },
      { 
        id: 2, 
        nome: 'Meia Maratona Matinal', 
        data: '2024-04-28',
        local: 'Parque Central',
        distancia: '21 km',
        categoria: 'Meia Maratona',
        status: 'Confirmado'
      },
      { 
        id: 3, 
        nome: 'Corrida 10K Noturna', 
        data: '2024-05-20',
        local: 'Av. Paulista',
        distancia: '10 km',
        categoria: 'Corrida 10K',
        status: 'Inscrição Aberta'
      }
    ],
    recentes: [
      { 
        id: 4, 
        nome: 'Corrida 5K Matinal', 
        data: '2024-03-10',
        local: 'Parque da Luz',
        distancia: '5 km',
        categoria: 'Corrida 5K',
        status: 'Concluída'
      },
      { 
        id: 5, 
        nome: 'Treino de Velocidade', 
        data: '2024-03-03',
        local: 'Estádio Municipal',
        distancia: '3 km',
        categoria: 'Treino',
        status: 'Concluída'
      }
    ],
    disponiveis: [
      { 
        id: 6, 
        nome: 'Ultramaratona 100K', 
        data: '2024-06-15',
        local: 'Serra da Mantiqueira',
        distancia: '100 km',
        categoria: 'Ultramaratona',
        status: 'Inscrição Aberta'
      },
      { 
        id: 7, 
        nome: 'Meia Maratona Noturna', 
        data: '2024-06-22',
        local: 'Av. Atlântica',
        distancia: '21 km',
        categoria: 'Meia Maratona',
        status: 'Inscrição Aberta'
      }
    ]
  };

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
      case 'perfil':
        navigate('/perfil');
        break;
      default:
        break;
    }
  };

  const handleRaceClick = (raceId) => {
    navigate(`/corrida-detalhes/${raceId}`);
  };

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const RaceCard = ({ race }) => (
    <div className="race-card" onClick={() => handleRaceClick(race.id)}>
      <div className="race-card-header">
        <div className="race-category-badge">{race.categoria}</div>
        <div className={`race-status-badge ${race.status.toLowerCase().replace(' ', '-')}`}>
          {race.status}
        </div>
      </div>
      <h3 className="race-card-title">{race.nome}</h3>
      <div className="race-card-info">
        <div className="race-info-item">
          <span className="race-info-label"></span>
          <span className="race-info-text">{new Date(race.data).toLocaleDateString('pt-BR')}</span>
        </div>
        <div className="race-info-item">
          <span className="race-info-label"></span>
          <span className="race-info-text">{race.local}</span>
        </div>
        <div className="race-info-item">
          <span className="race-info-label"></span>
          <span className="race-info-text">{race.distancia}</span>
        </div>
      </div>
    </div>
  );

  const RaceCategory = ({ title, races, categoryKey }) => (
    <div className="race-category-section">
      <button 
        className="race-category-toggle"
        onClick={() => toggleCategory(categoryKey)}
      >
        <span className="race-category-title">{title}</span>
        <span className={`race-toggle-icon ${expandedCategory === categoryKey ? 'expanded' : ''}`}>▼</span>
      </button>
      {expandedCategory === categoryKey && (
        <div className="race-category-content">
          {races.length > 0 ? (
            <div className="races-grid">
              {races.map((race) => (
                <RaceCard key={race.id} race={race} />
              ))}
            </div>
          ) : (
            <div className="no-races-message">
              Nenhuma corrida nesta categoria
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="upload-page">
      <div className="upload-header">
        <div className="upload-header-logo">
          <img src="/logo.webp" alt="BioFace" className="header-logo-small" />
        </div>
        <div className="upload-header-title">Minhas Corridas</div>
        <button className="header-icon-btn" title="Filtros">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
        </button>
      </div>

      <div className="upload-content">
        <div className="races-header">
          <h2 className="races-main-title">Corridas para Participar</h2>
          <p className="races-subtitle">Acompanhe suas inscrições e explore novas corridas</p>
        </div>

        <RaceCategory 
          title="Próximas Corridas" 
          races={corridasParticipando.proximas}
          categoryKey="proximas"
        />

        <RaceCategory 
          title="Corridas Recentes" 
          races={corridasParticipando.recentes}
          categoryKey="recentes"
        />

        <RaceCategory 
          title="Corridas Disponíveis" 
          races={corridasParticipando.disponiveis}
          categoryKey="disponiveis"
        />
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
          className={`nav-item ${activeNav === 'corridas' ? 'active' : ''}`}
          onClick={() => handleNavClick('corridas')}
        >
          <svg className="nav-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
            <polyline points="13 2 13 9 20 9"></polyline>
          </svg>
          <div>Corridas</div>
        </div>
      </div>
    </div>
  );
}

export default Corridas;

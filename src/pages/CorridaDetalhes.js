import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function CorridaDetalhes() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeNav, setActiveNav] = useState('corridas');

  // Dados detalhados das corridas
  const corridasDetalhes = {
    1: {
      id: 1,
      nome: 'Maratona da Cidade 2024',
      descricao: 'A maior maratona da região, com participantes de todo o Brasil e do exterior.',
      data: '2024-05-15',
      hora: '07:00',
      local: 'Centro da Cidade',
      endereco: 'Saída: Praça da República, Término: Parque Ibirapuera',
      distancia: '42 km',
      categoria: 'Maratona',
      status: 'Confirmado',
      participantes: 5432,
      minhaColocacao: 1245,
      tempo: null,
      descricaoCompleta: 'Uma experiência única de corrida pela região metropolitana. A rota passa por pontos históricos da cidade, com apoio em cada 2km.',
      requisitos: [
        'Inscrição válida',
        'Apresentar documento de identidade',
        'Usar número de peito',
        'Chegar 30 minutos antes',
        'Hidratação adequada'
      ],
      percurso: [
        { km: '0-5', local: 'Praça da República', dificuldade: 'Fácil' },
        { km: '5-15', local: 'Avenida Paulista', dificuldade: 'Moderado' },
        { km: '15-30', local: 'Zona Sul', dificuldade: 'Difícil' },
        { km: '30-42', local: 'Parque Ibirapuera', dificuldade: 'Fácil' }
      ],
      premiacao: [
        { colocacao: '1º lugar Geral', premio: 'R$ 5.000 + Troféu' },
        { colocacao: '2º lugar Geral', premio: 'R$ 3.000 + Troféu' },
        { colocacao: '3º lugar Geral', premio: 'R$ 1.500 + Troféu' },
        { colocacao: '1º lugar Feminino', premio: 'R$ 3.000 + Troféu' },
        { colocacao: '1º lugar Masculino', premio: 'R$ 3.000 + Troféu' }
      ]
    },
    2: {
      id: 2,
      nome: 'Meia Maratona Matinal',
      descricao: 'Meia maratona em ambiente de parque, ideal para corredores iniciantes.',
      data: '2024-04-28',
      hora: '06:30',
      local: 'Parque Central',
      endereco: 'Entrada Principal, Rua das Flores, 1000',
      distancia: '21 km',
      categoria: 'Meia Maratona',
      status: 'Confirmado',
      participantes: 2100,
      minhaColocacao: 356,
      tempo: '1h 45m 23s',
      descricaoCompleta: 'Corrida em ambiente seguro e tranquilo do parque, perfeita para quem quer começar a participar de competições.',
      requisitos: [
        'Inscrição válida',
        'Documento de identidade',
        'Número de peito',
        'Aquecimento prévio recomendado'
      ],
      percurso: [
        { km: '0-7', local: 'Entrada do Parque', dificuldade: 'Fácil' },
        { km: '7-15', local: 'Trilha Principal', dificuldade: 'Moderado' },
        { km: '15-21', local: 'Retorno', dificuldade: 'Fácil' }
      ],
      premiacao: [
        { colocacao: '1º lugar Geral', premio: 'R$ 1.500 + Troféu' },
        { colocacao: '2º lugar Geral', premio: 'R$ 1.000 + Troféu' },
        { colocacao: '3º lugar Geral', premio: 'R$ 500 + Troféu' }
      ]
    },
    3: {
      id: 3,
      nome: 'Corrida 10K Noturna',
      descricao: 'Corrida noturna com clima festivo e iluminação especial.',
      data: '2024-05-20',
      hora: '19:00',
      local: 'Av. Paulista',
      endereco: 'Início: Masp, Término: Consolação',
      distancia: '10 km',
      categoria: 'Corrida 10K',
      status: 'Inscrição Aberta',
      participantes: 1850,
      minhaColocacao: null,
      tempo: null,
      descricaoCompleta: 'Uma experiência única de corrida noturna pela Avenida Paulista, com música ao vivo e animação.',
      requisitos: [
        'Inscrição válida',
        'Roupa com elementos refletivos',
        'Número de peito luminoso fornecido',
        'Estar em bom estado de saúde'
      ],
      percurso: [
        { km: '0-5', local: 'Avenida Paulista Centro', dificuldade: 'Moderado' },
        { km: '5-10', local: 'Avenida Paulista Sul', dificuldade: 'Moderado' }
      ],
      premiacao: [
        { colocacao: '1º lugar Geral', premio: 'R$ 2.000 + Troféu' },
        { colocacao: '2º lugar Geral', premio: 'R$ 1.200 + Troféu' },
        { colocacao: '3º lugar Geral', premio: 'R$ 800 + Troféu' }
      ]
    },
    4: {
      id: 4,
      nome: 'Corrida 5K Matinal',
      descricao: 'Corrida curta para esquentar o dia.',
      data: '2024-03-10',
      hora: '07:00',
      local: 'Parque da Luz',
      endereco: 'Entrada Principal',
      distancia: '5 km',
      categoria: 'Corrida 5K',
      status: 'Concluída',
      participantes: 850,
      minhaColocacao: 123,
      tempo: '25m 45s',
      descricaoCompleta: 'Corrida curta em ambiente familiar e acessível.',
      requisitos: [],
      percurso: [],
      premiacao: []
    },
    5: {
      id: 5,
      nome: 'Treino de Velocidade',
      descricao: 'Sessão de treino focada em velocidade.',
      data: '2024-03-03',
      hora: '06:00',
      local: 'Estádio Municipal',
      endereco: 'Complexo Esportivo Central',
      distancia: '3 km',
      categoria: 'Treino',
      status: 'Concluída',
      participantes: 320,
      minhaColocacao: 45,
      tempo: '12m 30s',
      descricaoCompleta: 'Treino estruturado para melhorar sua velocidade.',
      requisitos: [],
      percurso: [],
      premiacao: []
    },
    6: {
      id: 6,
      nome: 'Ultramaratona 100K',
      descricao: 'Desafio extremo de resistência pela serra.',
      data: '2024-06-15',
      hora: '05:00',
      local: 'Serra da Mantiqueira',
      endereco: 'Pico da Pedra Grande',
      distancia: '100 km',
      categoria: 'Ultramaratona',
      status: 'Inscrição Aberta',
      participantes: 320,
      minhaColocacao: null,
      tempo: null,
      descricaoCompleta: 'O maior desafio de ultramaratona da região. Apenas para corredores experientes.',
      requisitos: [
        'Experiência mínima: 3 maratonas completas',
        'Inscrição prévia e confirmação',
        'Equipamento de segurança obrigatório',
        'Seguir rigorosamente o regulamento'
      ],
      percurso: [
        { km: '0-20', local: 'Vale do Pinheiro', dificuldade: 'Difícil' },
        { km: '20-50', local: 'Montanha Principal', dificuldade: 'Muito Difícil' },
        { km: '50-75', local: 'Planalto', dificuldade: 'Muito Difícil' },
        { km: '75-100', local: 'Descida Final', dificuldade: 'Difícil' }
      ],
      premiacao: [
        { colocacao: '1º lugar Geral', premio: 'R$ 10.000 + Troféu' },
        { colocacao: '2º lugar Geral', premio: 'R$ 6.000 + Troféu' },
        { colocacao: '3º lugar Geral', premio: 'R$ 3.000 + Troféu' }
      ]
    },
    7: {
      id: 7,
      nome: 'Meia Maratona Noturna',
      descricao: 'Corrida noturna pela orla da praia.',
      data: '2024-06-22',
      hora: '18:30',
      local: 'Av. Atlântica',
      endereco: 'Saída: Posto 6, Término: Arpoador',
      distancia: '21 km',
      categoria: 'Meia Maratona',
      status: 'Inscrição Aberta',
      participantes: 1500,
      minhaColocacao: null,
      tempo: null,
      descricaoCompleta: 'Meia maratona noturna pela orla com vista do mar.',
      requisitos: [
        'Roupa com elementos refletivos',
        'Inscrição válida'
      ],
      percurso: [
        { km: '0-7', local: 'Orla Sul', dificuldade: 'Fácil' },
        { km: '7-21', local: 'Orla e Mirante', dificuldade: 'Moderado' }
      ],
      premiacao: [
        { colocacao: '1º lugar Geral', premio: 'R$ 2.000 + Troféu' },
        { colocacao: '2º lugar Geral', premio: 'R$ 1.200 + Troféu' }
      ]
    }
  };

  const corrida = corridasDetalhes[id];

  const handleNavClick = (navItem) => {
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
      case 'corridas':
        navigate('/corridas');
        break;
      default:
        break;
    }
  };

  if (!corrida) {
    return (
      <div className="upload-page">
        <div className="upload-header">
          <button className="header-icon-btn" onClick={() => navigate('/corridas')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <div className="upload-header-title">Corrida não encontrada</div>
        </div>
      </div>
    );
  }

  return (
    <div className="upload-page">
      <div className="upload-header">
        <button className="header-icon-btn" onClick={() => navigate('/corridas')} title="Voltar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <path d="M19 12H5M12 19l-7-7 7-7"></path>
          </svg>
        </button>
        <div className="upload-header-title">Detalhes da Corrida</div>
        <div style={{ width: '32px' }}></div>
      </div>

      <div className="upload-content">
        <div className="race-details-header">
          <div className="race-details-badge-container">
            <span className="race-details-category">{corrida.categoria}</span>
            <span className={`race-details-status ${corrida.status.toLowerCase().replace(' ', '-')}`}>
              {corrida.status}
            </span>
          </div>
          <h1 className="race-details-title">{corrida.nome}</h1>
          <p className="race-details-description">{corrida.descricao}</p>
        </div>

        <div className="race-details-card">
          <div className="race-info-grid">
            <div className="race-info-box">
              <span className="race-info-icon"></span>
              <div>
                <p className="race-info-label">Data</p>
                <p className="race-info-value">{new Date(corrida.data).toLocaleDateString('pt-BR')}</p>
              </div>
            </div>
            <div className="race-info-box">
              <span className="race-info-icon"></span>
              <div>
                <p className="race-info-label">Horário</p>
                <p className="race-info-value">{corrida.hora}</p>
              </div>
            </div>
            <div className="race-info-box">
              <span className="race-info-icon"></span>
              <div>
                <p className="race-info-label">Local</p>
                <p className="race-info-value">{corrida.local}</p>
              </div>
            </div>
            <div className="race-info-box">
              <span className="race-info-icon"></span>
              <div>
                <p className="race-info-label">Distância</p>
                <p className="race-info-value">{corrida.distancia}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="race-details-card">
          <h2 className="race-details-section-title">Informações Completas</h2>
          <p className="race-details-full-description">{corrida.descricaoCompleta}</p>
          <div className="race-details-meta">
            <div className="race-meta-item">
              <p className="race-meta-label">Participantes</p>
              <p className="race-meta-value">{corrida.participantes}</p>
            </div>
            {corrida.minhaColocacao && (
              <div className="race-meta-item">
                <p className="race-meta-label">Minha Colocação</p>
                <p className="race-meta-value">#{corrida.minhaColocacao}</p>
              </div>
            )}
            {corrida.tempo && (
              <div className="race-meta-item">
                <p className="race-meta-label">Meu Tempo</p>
                <p className="race-meta-value">{corrida.tempo}</p>
              </div>
            )}
          </div>
        </div>

        {corrida.requisitos.length > 0 && (
          <div className="race-details-card">
            <h2 className="race-details-section-title">Requisitos</h2>
            <ul className="race-requirements-list">
              {corrida.requisitos.map((req, idx) => (
                <li key={idx} className="race-requirement-item">✓ {req}</li>
              ))}
            </ul>
          </div>
        )}

        {corrida.percurso.length > 0 && (
          <div className="race-details-card">
            <h2 className="race-details-section-title">Percurso</h2>
            <div className="race-route-list">
              {corrida.percurso.map((trecho, idx) => (
                <div key={idx} className="race-route-item">
                  <div className="race-route-km">{trecho.km}</div>
                  <div className="race-route-info">
                    <p className="race-route-local">{trecho.local}</p>
                    <p className="race-route-difficulty">Dificuldade: {trecho.dificuldade}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {corrida.premiacao.length > 0 && (
          <div className="race-details-card">
            <h2 className="race-details-section-title">Premiação</h2>
            <div className="race-awards-list">
              {corrida.premiacao.map((award, idx) => (
                <div key={idx} className="race-award-item">
                  <div className="race-award-position">{award.colocacao}</div>
                  <div className="race-award-prize">{award.premio}</div>
                </div>
              ))}
            </div>
          </div>
        )}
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

export default CorridaDetalhes;

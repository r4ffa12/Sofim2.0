import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { SITE_FEATURES } from '../data/content';
import '../styles/diagnostico.css';

const PERGUNTAS = [
  {
    id: 1,
    pergunta: 'Como está a frequência de postagens do seu Instagram hoje?',
    opcoes: [
      { texto: 'Posto só quando sobra tempo na rotina', pontos: 1 },
      { texto: 'Posto algumas vezes, mas sem padrão definido', pontos: 2 },
      { texto: 'Posto com constância, mas sinto pouco retorno', pontos: 3 },
    ],
  },
  {
    id: 2,
    pergunta: 'Quem cuida da estratégia, roteiros e edição dos conteúdos?',
    opcoes: [
      { texto: 'Eu mesmo(a) faço tudo sozinho(a) na correria', pontos: 1 },
      { texto: 'Tenho ajuda pontual, mas falta visão estratégica', pontos: 2 },
      { texto: 'Tenho equipe, mas falta posicionamento e identidade', pontos: 3 },
    ],
  },
  {
    id: 3,
    pergunta: 'Quando alguém entra no seu perfil hoje, o que acontece?',
    opcoes: [
      { texto: 'Não fica claro o que eu faço nem por que contratar', pontos: 1 },
      { texto: 'Até entende o serviço, mas não gera desejo imediato', pontos: 2 },
      { texto: 'Gera curiosidade, mas poucos chamam no direct/link', pontos: 3 },
    ],
  },
  {
    id: 4,
    pergunta: 'Qual é o principal objetivo da sua marca nos próximos 90 dias?',
    opcoes: [
      { texto: 'Organizar a casa e sair do improviso', pontos: 1 },
      { texto: 'Construir autoridade e profissionalizar a imagem', pontos: 2 },
      { texto: 'Transformar seguidores em clientes recorrentes', pontos: 3 },
    ],
  },
];

const RESULTADOS = {
  iniciante: {
    badge: 'NÍVEL 1 • PRESENÇA INTERMITENTE',
    titulo: 'Perfil no Improviso',
    descricao:
      'Você já entrega um trabalho excelente fora das telas, mas a falta de constância e clareza faz com que o público não perceba o real valor da sua marca no digital.',
    recomendacao: 'Pacote Movimento — Para começar no digital (a partir de R$ 600/mês)',
    planoSugerido: 'Pacote Movimento',
  },
  intermediario: {
    badge: 'NÍVEL 2 • CONSTRUÇÃO DE AUTORIDADE',
    titulo: 'Potencial Reprimido',
    descricao:
      'Você já se movimenta nas redes, mas sem um funil de conteúdo intencional e identidade alinhada, acaba gastando energia sem converter atenção em vendas.',
    recomendacao: 'Pacote Conecta — Presença com estratégia (a partir de R$ 800/mês)',
    planoSugerido: 'Pacote Conecta',
  },
  avancado: {
    badge: 'NÍVEL 3 • ESCALA E POSICIONAMENTO',
    titulo: 'Pronto para Escalar',
    descricao:
      'Sua base já existe e há consistência. O próximo passo é refinar a narrativa, elevar a estética audiovisual e transformar autoridade em demanda previsível.',
    recomendacao: 'Pacote Crescimento — Gestão completa (a partir de R$ 1.500/mês)',
    planoSugerido: 'Pacote Crescimento',
  },
};

export default function DiagnosticoSofiM({ onSelecionarPlano }) {
  const [etapa, setEtapa] = useState(0); // 0 a 3 = perguntas | 4 = resultado
  const [respostas, setRespostas] = useState([]);

  const perguntaAtual = PERGUNTAS[etapa];
  const progresso = Math.round(((etapa + 1) / PERGUNTAS.length) * 100);

  const handleEscolherOpcao = (opcao) => {
    if (etapa >= PERGUNTAS.length) return;
    setRespostas((prev) => [...prev, opcao]);
    setEtapa((prev) => prev + 1);
  };

  const handleVoltar = () => {
    setRespostas((prev) => prev.slice(0, -1));
    setEtapa((prev) => Math.max(0, prev - 1));
  };

  const handleReiniciar = () => {
    setEtapa(0);
    setRespostas([]);
  };

  const calcularResultado = () => {
    const soma = respostas.reduce((acc, item) => acc + item.pontos, 0);
    if (soma <= 6) return RESULTADOS.iniciante;
    if (soma <= 9) return RESULTADOS.intermediario;
    return RESULTADOS.avancado;
  };

  const resultadoFinal = etapa === PERGUNTAS.length ? calcularResultado() : null;

  const handleAgendarComResultado = (plano) => {
    if (onSelecionarPlano) {
      onSelecionarPlano(plano);
    }
    const secaoContato = document.getElementById('contato');
    if (secaoContato) {
      secaoContato.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="diagnostico" className="section diag-section">
      <div className="diag-wrapper">
        {/* Cabeçalho */}
        <div className="diag-header animate-on-scroll">
          <div className="diag-pill">
            <svg
              className="diag-star"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
            <span>Ferramenta Interativa SofiM</span>
          </div>

          <h2 className="diag-script-title">Diagnóstico Rápido do seu Perfil</h2>

          <p className="diag-subtitle">
            Responda 4 perguntas rápidas e descubra o nível atual de posicionamento do seu
            Instagram e qual formato de acompanhamento acelera seus resultados.
          </p>
        </div>

        {/* Card Principal */}
        <div className="diag-card">
          {etapa < PERGUNTAS.length ? (
            <div className="diag-step" key={perguntaAtual.id}>
              {/* Topo: Contador e Porcentagem */}
              <div className="diag-progress-meta">
                <span>
                  Pergunta {etapa + 1} de {PERGUNTAS.length}
                </span>
                <span>{progresso}%</span>
              </div>

              {/* Barra de Progresso */}
              <div
                className="diag-progress-track"
                role="progressbar"
                aria-valuenow={progresso}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progresso do diagnóstico"
              >
                <div className="diag-progress-fill" style={{ width: `${progresso}%` }} />
              </div>

              {/* Título da Pergunta */}
              <h3 className="diag-question">{perguntaAtual.pergunta}</h3>

              {/* Lista de Opções */}
              <div className="diag-options">
                {perguntaAtual.opcoes.map((opcao, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleEscolherOpcao(opcao)}
                    className="diag-option-btn"
                  >
                    <span className="diag-option-text">{opcao.texto}</span>
                    <svg
                      className="diag-option-arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                ))}
              </div>

              {/* Botão Voltar (a partir da pergunta 2) */}
              {etapa > 0 && (
                <div className="diag-back-wrap">
                  <button type="button" onClick={handleVoltar} className="diag-back-btn">
                    &larr; Voltar para a pergunta anterior
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Tela de Resultado */
            <div className="diag-result">
              <span className="diag-result-badge">{resultadoFinal.badge}</span>

              <h3 className="diag-result-title">Diagnóstico: {resultadoFinal.titulo}</h3>

              <p className="diag-result-desc">{resultadoFinal.descricao}</p>

              <div className="diag-recommendation-box">
                <p className="diag-recommendation-label">Formato ideal para o seu momento</p>
                <p className="diag-recommendation-value">{resultadoFinal.recomendacao}</p>
              </div>

              <div className="diag-result-actions">
                <button
                  type="button"
                  onClick={() => handleAgendarComResultado(resultadoFinal.planoSugerido)}
                  className="diag-btn-primary"
                >
                  Agendar Reunião Estratégica
                </button>

                <button
                  type="button"
                  onClick={handleReiniciar}
                  className="diag-btn-secondary"
                >
                  Refazer diagnóstico
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <a
        href={SITE_FEATURES.showVideos ? '#producao' : '#pronto'}
        className="next-section-arrow"
        aria-label={SITE_FEATURES.showVideos ? 'Rolar para portfólio de vídeos' : 'Rolar para começar seu projeto'}
      >
        <ArrowDown size={19} aria-hidden="true" />
      </a>
    </section>
  );
}

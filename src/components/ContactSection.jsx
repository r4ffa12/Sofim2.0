import { useEffect, useRef, useState } from 'react';
import { Instagram, Mail, MessageCircle, Send } from 'lucide-react';
import { BRAND, SERVICE_OPTIONS, buildWhatsAppUrl } from '../data/content';
import { BrandFeather, DiamondDivider } from './BrandElements';

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactSection({ selectedService, onServiceChange, focusSignal }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const nomeInputRef = useRef(null);

  useEffect(() => {
    if (focusSignal > 0 && nomeInputRef.current) {
      const timer = window.setTimeout(() => {
        nomeInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [focusSignal]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim(),
      interesse: selectedService,
    };

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
    const digitosTel = payload.telefone.replace(/\D/g, '');

    if (payload.nome.length < 2) {
      setStatus({ type: 'error', message: 'Conta pra gente o seu nome completo.' });
      nomeInputRef.current?.focus();
      return;
    }

    if (!emailValido) {
      setStatus({ type: 'error', message: 'Por favor, informe um e-mail válido.' });
      return;
    }

    if (digitosTel.length < 10) {
      setStatus({
        type: 'error',
        message: 'Informe um WhatsApp ou telefone válido com DDD.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(BRAND.googleScriptUrl, {
        redirect: 'follow',
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus({
        type: 'success',
        message: 'Mensagem recebida! A Maria ou a Sofia vai te responder bem rapidinho.',
      });
      setNome('');
      setEmail('');
      setTelefone('');
    } catch (err) {
      console.error('Erro ao enviar formulário:', err);
      setStatus({
        type: 'error',
        message: `Ops, não conseguimos enviar por aqui agora. Chama a gente no WhatsApp: ${BRAND.contacts.maria.phoneDisplay}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mariaUrl = buildWhatsAppUrl(
    BRAND.contacts.maria.whatsappNumber,
    'Oi Maria! Vi o portfólio da SofiM e queria conversar sobre o meu perfil.'
  );
  const sofiaUrl = buildWhatsAppUrl(
    BRAND.contacts.sofia.whatsappNumber,
    'Oi Sofia! Vi o portfólio da SofiM e queria conversar sobre o meu perfil.'
  );

  return (
    <section id="contato" className="section pattern-bg">
      <BrandFeather className="feather-contact" />

      <div className="container">
        <div className="contato-airy-grid animate-on-scroll">
          {/* Coluna Esquerda: Arco Editorial + Grid 2x2 de Canais Leves */}
          <div className="contato-left-col">
            <div className="contato-arch-clean">
              <img
                src="/imagem/sofim-fundadoras.jpg"
                alt="Sofia e Maria sorrindo juntas — fundadoras da SofiM Social Media"
                width="800"
                height="1200"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="contato-channels-light">
              <a
                href={mariaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-card-light"
              >
                <span className="channel-icon-light" aria-hidden="true">
                  <MessageCircle size={17} />
                </span>
                <span className="channel-info-light">
                  <strong>WhatsApp Maria</strong>
                  <span>(73) 98151-0026</span>
                </span>
              </a>

              <a
                href={sofiaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-card-light"
              >
                <span className="channel-icon-light" aria-hidden="true">
                  <MessageCircle size={17} />
                </span>
                <span className="channel-info-light">
                  <strong>WhatsApp Sofia</strong>
                  <span>(73) 99821-4238</span>
                </span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-card-light"
              >
                <span className="channel-icon-light" aria-hidden="true">
                  <Instagram size={17} />
                </span>
                <span className="channel-info-light">
                  <strong>Instagram</strong>
                  <span>{BRAND.handle}</span>
                </span>
              </a>

              <a href={`mailto:${BRAND.email}`} className="channel-card-light">
                <span className="channel-icon-light" aria-hidden="true">
                  <Mail size={17} />
                </span>
                <span className="channel-info-light">
                  <strong>E-mail</strong>
                  <span>{BRAND.email}</span>
                </span>
              </a>
            </div>
          </div>

          {/* Coluna Direita: Card Off-White Limpo com Cabeçalho + Formulário */}
          <form id="contactForm" className="contato-form-card" onSubmit={handleSubmit} noValidate>
            <span className="section-eyebrow">Sem robôs nem burocracia</span>
            <h2>Vamos falar sobre a sua marca</h2>
            <p className="contato-form-script">atendimento direto com a Maria e a Sofia</p>
            <DiamondDivider className="divider-left contato-form-divider" />

            <div className="form-group">
              <label htmlFor="nome">Seu nome</label>
              <input
                ref={nomeInputRef}
                id="nome"
                type="text"
                name="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Como podemos te chamar?"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Seu melhor e-mail</label>
              <input
                id="email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@email.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="telefone">WhatsApp / Telefone</label>
              <input
                id="telefone"
                type="tel"
                name="telefone"
                value={telefone}
                onChange={(e) => setTelefone(formatPhone(e.target.value))}
                placeholder="(73) 99999-9999"
                autoComplete="tel"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="interesse">Como podemos te ajudar?</label>
              <select
                id="interesse"
                name="interesse"
                value={selectedService}
                onChange={(e) => onServiceChange(e.target.value)}
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn" disabled={submitting}>
              <Send size={15} aria-hidden="true" />
              {submitting ? 'Enviando...' : 'Quero conversar com vocês'}
            </button>

            <p
              id="form-status"
              className={`form-status ${status.type}`.trim()}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>

            <p className="privacidade">
              Seus dados ficam só com a gente. Respondemos rapidinho!
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

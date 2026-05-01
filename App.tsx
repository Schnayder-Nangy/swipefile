import { useState, useEffect, useRef } from 'react';
import {
  Zap, ExternalLink, Code, Image as ImgIcon, MessageCircle,
  CreditCard, X, Eye, EyeOff, LogOut, Lock, User,
  TrendingUp, Shield, Globe, ChevronRight,
  Copy, Check, Crown, Target, DollarSign, Video, Package,
  Play, Star
} from 'lucide-react';

/* ══════════════════════════════════════════
   TYPES
══════════════════════════════════════════ */
interface Offer {
  id: number;
  title: string;
  niche: string;
  badge: string;
  badgeVariant: 'gold' | 'red' | 'green';
  emoji: string;
  bgGradient: string;
  description: string;
  goal: string;
  vsl?: string;
  product?: string;
  salesPage?: string;
  salesPageCode?: string;
  creatives?: string;
  platforms: Array<{ name: string; url: string }>;
  pitchWhatsapp?: boolean;
  earning: string;
  tags: string[];
}

/* ══════════════════════════════════════════
   DATA
══════════════════════════════════════════ */
const OFFERS: Offer[] = [
  {
    id: 1,
    title: 'Oferta Napster — $1M/Mês',
    niche: 'ED — Disfunção Erétil',
    badge: '$1M / MÊS',
    badgeVariant: 'gold',
    emoji: '🐴',
    bgGradient: 'linear-gradient(140deg, #130000 0%, #200008 50%, #0f0a00 100%)',
    description:
      'Oferta premium validada no nicho adulto de Disfunção Erétil. VSL de alta conversão com criativos testados e aprovados. Produto físico + digital de alto ticket pronto para rodar em múltiplas plataformas nacionais.',
    goal: '$1.000.000 / mês',
    vsl: 'https://shre.ink/7uEa',
    product: 'https://paudecavalo.netlify.app/',
    salesPage: 'https://pau-de-cavalo-sem-hook.netlify.app/',
    salesPageCode: 'https://shre.ink/7uNz',
    creatives: 'https://shre.ink/7uN5',
    platforms: [{ name: 'RatixPay', url: 'https://ratixpay.co.mz/' }],
    pitchWhatsapp: true,
    earning: 'Alta Comissão',
    tags: ['Nicho Adulto', 'ED', 'Alta Conversão', 'Validado', 'Nacional'],
  },
];

/* ══════════════════════════════════════════
   PARTICLES
══════════════════════════════════════════ */
const PARTICLE_DATA = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: 2 + (i * 0.3 % 3),
  left: (i * 37 + 11) % 100,
  delay: (i * 1.7) % 12,
  duration: 12 + (i * 2.3) % 14,
  isRed: i % 3 !== 0,
}));

function Particles() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {PARTICLE_DATA.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size, height: p.size,
            left: `${p.left}%`, bottom: '-10px',
            background: p.isRed ? 'rgba(229,9,20,0.7)' : 'rgba(0,209,82,0.7)',
            boxShadow: p.isRed ? '0 0 6px rgba(229,9,20,0.5)' : '0 0 6px rgba(0,209,82,0.5)',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   LOGO MARK
══════════════════════════════════════════ */
function NapsterLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const iconSize = size === 'lg' ? 40 : size === 'sm' ? 28 : 34;
  const iconInner = size === 'lg' ? 22 : size === 'sm' ? 15 : 18;
  const fontSize = size === 'lg' ? 52 : size === 'sm' ? 22 : 28;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        className="logo-icon"
        style={{ width: iconSize, height: iconSize, borderRadius: size === 'sm' ? 8 : 10 }}
      >
        <Zap size={iconInner} color="#fff" fill="#fff" />
      </div>
      <div>
        <div className="napster-logo" style={{ fontSize }}> NAPSTER</div>
        {size !== 'sm' && (
          <div style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: 8, fontWeight: 700, letterSpacing: 4,
            color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase',
            marginTop: -2, paddingLeft: 2,
          }}>
            ACADEMY
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   TICKER BAR
══════════════════════════════════════════ */
const TICKER_ITEMS = [
  { label: 'NOVO', text: 'Oferta Nacional Validada — ED' },
  { label: 'LIVE', text: 'VSL de Alta Conversão Disponível' },
  { label: 'HOT', text: 'Meta: $1.000.000 / mês' },
  { label: 'STAR', text: 'Criativos testados e aprovados' },
  { label: 'GOLD', text: 'Área de membros premium — acesso exclusivo' },
  { label: 'PRO',  text: 'Pitch WhatsApp ensinado na call' },
];

function TickerBar() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker-bar">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <div key={i} className="ticker-item">
            <span className="ticker-label">{item.label}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   STAT BAR
══════════════════════════════════════════ */
function StatBar() {
  const stats = [
    { icon: <DollarSign size={16} />, iconBg: 'rgba(240,180,41,0.12)', iconColor: '#f0b429', num: '$1M', label: 'Meta Mensal' },
    { icon: <TrendingUp size={16} />, iconBg: 'rgba(0,209,82,0.1)',  iconColor: '#00d152', num: '100%', label: 'Criativos Validados' },
    { icon: <Target size={16} />,     iconBg: 'rgba(229,9,20,0.1)',  iconColor: '#e50914', num: 'TOP',  label: 'Nicho Nacional' },
    { icon: <Play size={16} />,       iconBg: 'rgba(229,9,20,0.1)',  iconColor: '#e50914', num: 'VSL',  label: 'Alta Conversão' },
  ];
  return (
    <div className="stat-bar">
      {stats.map(s => (
        <div key={s.label} className="stat-cell">
          <div className="stat-icon" style={{ background: s.iconBg, color: s.iconColor }}>
            {s.icon}
          </div>
          <div>
            <div className="stat-cell-num" style={{ color: s.iconColor }}>{s.num}</div>
            <div className="stat-cell-label">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="hero" style={{ paddingTop: 64 }}>
      <div className="hero-bg-layer" ref={bgRef} />
      <div className="hero-grid" />
      <Particles />
      <div className="hero-fade-bottom" />
      <div className="hero-fade-right" />

      {/* Right visual */}
      <div className="hero-visual">
        {[180, 270, 360].map((size, i) => (
          <div
            key={i}
            className="hero-ring"
            style={{
              width: size, height: size,
              animationDelay: `${i * 1.3}s`,
              animationDuration: `${4 + i}s`,
            }}
          />
        ))}
        <div className="hero-orb">🏆</div>
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow anim-fade-up">
          Napster Academy — Swipe File Exclusivo
        </div>

        <h1 className="hero-title anim-fade-up d1">
          AS MELHORES<br />
          <span className="accent">OFERTAS</span><br />
          DO MERCADO
        </h1>

        <p className="hero-sub anim-fade-up d2">
          Acesse ofertas nacionais validadas, criativos testados,
          VSLs de alta conversão e páginas de venda prontas para
          escalar ao máximo.
        </p>

        <div className="hero-stats anim-fade-up d3">
          {[
            { num: '$1M', label: 'Meta/Mês', color: '#f0b429' },
            { num: '100%', label: 'Validado', color: '#00d152' },
            { num: '🔥', label: 'Em Alta', color: '#e50914' },
          ].map((s, i) => (
            <>
              {i > 0 && <div key={`div-${i}`} className="hero-stat-divider" />}
              <div key={s.label}>
                <div className="hero-stat-num" style={{ color: s.color }}>{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            </>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   OFFER MODAL
══════════════════════════════════════════ */
function OfferModal({ offer, onClose }: { offer: Offer; onClose: () => void }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                <span className={`badge badge-${offer.badgeVariant}`}>{offer.badge}</span>
                {offer.tags.slice(0, 3).map(t => (
                  <span key={t} className="badge badge-white">{t}</span>
                ))}
              </div>
              <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 19, fontWeight: 800, color: '#fff', lineHeight: 1.3, letterSpacing: -0.3 }}>
                {offer.title}
              </h2>
              <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 5 }}>
                Nicho: <span style={{ color: '#e50914', fontWeight: 600 }}>{offer.niche}</span>
              </p>
            </div>
            <button className="close-btn" onClick={onClose}><X size={16} /></button>
          </div>
        </div>

        {/* Scroll area */}
        <div className="modal-scroll">
          <div className="modal-body">

            {/* Description */}
            <div className="modal-section">
              <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
                {offer.description}
              </p>
            </div>

            {/* Info grid */}
            <div className="modal-info-grid" style={{ marginBottom: 26 }}>
              <div className="modal-info-box">
                <div className="modal-info-label">Meta de Faturamento</div>
                <div className="modal-info-value" style={{ color: '#f0b429' }}>{offer.goal}</div>
              </div>
              <div className="modal-info-box">
                <div className="modal-info-label">Potencial de Comissão</div>
                <div className="modal-info-value" style={{ color: '#00d152' }}>{offer.earning}</div>
              </div>
            </div>

            {/* Links */}
            <div className="modal-section">
              <div className="modal-section-title">Links do Produto</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {offer.vsl && (
                  <a href={offer.vsl} target="_blank" rel="noopener noreferrer" className="lbtn lbtn-red">
                    <Video size={13} />
                    <span style={{ flex: 1 }}>VSL — Video Sales Letter</span>
                    <ExternalLink size={11} />
                  </a>
                )}
                {offer.product && (
                  <a href={offer.product} target="_blank" rel="noopener noreferrer" className="lbtn lbtn-green">
                    <Package size={13} />
                    <span style={{ flex: 1 }}>Entregável (Produto)</span>
                    <ExternalLink size={11} />
                  </a>
                )}
                {offer.salesPage && (
                  <a href={offer.salesPage} target="_blank" rel="noopener noreferrer" className="lbtn lbtn-ghost">
                    <Globe size={13} />
                    <span style={{ flex: 1 }}>Página de Venda (PV)</span>
                    <ExternalLink size={11} />
                  </a>
                )}
                {offer.salesPageCode && (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <a href={offer.salesPageCode} target="_blank" rel="noopener noreferrer" className="lbtn lbtn-ghost" style={{ flex: 1 }}>
                      <Code size={13} />
                      <span style={{ flex: 1 }}>PV — Código HTML</span>
                      <ExternalLink size={11} />
                    </a>
                    <button
                      className="lbtn lbtn-ghost"
                      style={{ padding: '7px 13px', flexShrink: 0 }}
                      onClick={() => copy(offer.salesPageCode!, 'code')}
                    >
                      {copied === 'code' ? <Check size={13} color="#00d152" /> : <Copy size={13} />}
                    </button>
                  </div>
                )}
                {offer.creatives && (
                  <a href={offer.creatives} target="_blank" rel="noopener noreferrer" className="lbtn lbtn-gold">
                    <ImgIcon size={13} />
                    <span style={{ flex: 1 }}>Criativos Validados</span>
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>

            {/* Platforms */}
            <div className="modal-section">
              <div className="modal-section-title">Plataformas para Rodar</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {offer.platforms.map(p => (
                  <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="lbtn lbtn-red">
                    <CreditCard size={13} />
                    {p.name}
                    <ExternalLink size={11} />
                  </a>
                ))}
                {offer.pitchWhatsapp && (
                  <div className="lbtn lbtn-green">
                    <MessageCircle size={13} />
                    Pitch WhatsApp
                    <span style={{ fontSize: 9, opacity: 0.55, fontWeight: 400 }}>(Call)</span>
                  </div>
                )}
              </div>
            </div>

            {/* Tags */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: 6,
              padding: '16px 0 0',
              borderTop: '1px solid rgba(255,255,255,0.05)',
            }}>
              {offer.tags.map(tag => (
                <span key={tag} className="badge badge-white" style={{ fontSize: 9 }}>#{tag.replace(' ', '')}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   OFFER CARD
══════════════════════════════════════════ */
function OfferCard({ offer, onClick }: { offer: Offer; onClick: () => void }) {
  return (
    <div className="offer-card" onClick={onClick}>
      {/* Thumbnail */}
      <div className="card-thumb" style={{ background: offer.bgGradient }}>
        {/* Ambient glows */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: 'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(229,9,20,0.1), transparent)',
        }} />
        <div style={{ fontSize: 56, position: 'relative', zIndex: 1, filter: 'drop-shadow(0 0 24px rgba(229,9,20,0.2))' }}>
          {offer.emoji}
        </div>
        <div className="card-thumb-overlay" />
        <div className="card-top-badge">
          <span className={`badge badge-${offer.badgeVariant}`}>{offer.badge}</span>
        </div>
        <div className="card-niche-label">{offer.niche}</div>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="card-title">{offer.title}</div>

        <div className="card-row">
          <div className="card-row-item"><DollarSign size={10} />{offer.goal}</div>
          <div className="card-row-item"><Star size={10} />{offer.earning}</div>
          <div className="card-row-item"><Target size={10} />Validado</div>
        </div>

        {/* Quick links */}
        <div className="card-quick-links">
          {offer.vsl && (
            <a href={offer.vsl} target="_blank" rel="noopener noreferrer"
              className="lbtn lbtn-red"
              style={{ fontSize: 10, padding: '5px 10px' }}
              onClick={e => e.stopPropagation()}
            >
              <Play size={10} />VSL
            </a>
          )}
          {offer.salesPage && (
            <a href={offer.salesPage} target="_blank" rel="noopener noreferrer"
              className="lbtn lbtn-ghost"
              style={{ fontSize: 10, padding: '5px 10px' }}
              onClick={e => e.stopPropagation()}
            >
              <Globe size={10} />PV
            </a>
          )}
          {offer.creatives && (
            <a href={offer.creatives} target="_blank" rel="noopener noreferrer"
              className="lbtn lbtn-gold"
              style={{ fontSize: 10, padding: '5px 10px' }}
              onClick={e => e.stopPropagation()}
            >
              <ImgIcon size={10} />Criativos
            </a>
          )}
        </div>

        {/* CTA */}
        <button className="card-cta" onClick={onClick}>
          Ver todos os materiais <ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════ */
function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [filter, setFilter] = useState('Todos');

  const FILTERS = ['Todos', 'ED', 'Nacional', 'Alta Conversão', 'Validado'];

  const filtered = filter === 'Todos'
    ? OFFERS
    : OFFERS.filter(o => o.tags.includes(filter) || o.niche.includes(filter));

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <div className="scan-line" />

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <NapsterLogo size="sm" />

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Live indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <div className="live-dot" />
            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: 0.3 }}>
              {OFFERS.length} oferta{OFFERS.length !== 1 ? 's' : ''} ativa{OFFERS.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="member-chip">
            <Crown size={11} color="#f0b429" />
            Premium
          </div>

          <button className="logout-btn" onClick={onLogout}>
            <LogOut size={13} />
            Sair
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <Hero />

      {/* ── TICKER ── */}
      <TickerBar />

      {/* ── STAT BAR ── */}
      <StatBar />

      {/* ── OFFERS SECTION ── */}
      <div className="section">
        {/* Header row */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          gap: 20, flexWrap: 'wrap', marginBottom: 28,
        }}>
          <div>
            <div className="section-label">
              <TrendingUp size={11} />
              Swipe File
            </div>
            <div className="section-heading">Ofertas em Destaque</div>
            <div className="section-sub">Clique em qualquer oferta para ver todos os materiais</div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button
                key={f}
                className={`pill${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 20,
        }}>
          {filtered.map(o => (
            <OfferCard key={o.id} offer={o} onClick={() => setSelectedOffer(o)} />
          ))}

          {/* Coming soon */}
          <div className="coming-card">
            <div className="coming-icon">
              <Zap size={22} />
            </div>
            <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.2)' }}>
              Em Breve
            </p>
            <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.15)', lineHeight: 1.7, maxWidth: 220 }}>
              Novas ofertas nacionais validadas chegando. Fique atento.
            </p>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* ── INFO SECTION ── */}
      <div className="section" style={{ paddingTop: 48 }}>
        <div className="info-section">
          {/* Ambient glow */}
          <div style={{
            position: 'absolute', top: -80, right: -80, width: 300, height: 300,
            background: 'radial-gradient(circle, rgba(229,9,20,0.06), transparent 65%)',
            borderRadius: '50%', pointerEvents: 'none',
          }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12, flexShrink: 0,
              background: 'linear-gradient(135deg, rgba(229,9,20,0.2), rgba(229,9,20,0.05))',
              border: '1px solid rgba(229,9,20,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Crown size={18} color="#e50914" />
            </div>
            <div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>
                O que é o Swipe File Napster?
              </div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: 'var(--txt-secondary)', marginTop: 2 }}>
                Seu arsenal completo de ofertas validadas
              </div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 12,
          }}>
            {[
              { icon: <Video size={15} />, bg: 'rgba(229,9,20,0.1)', color: '#e50914', title: 'VSLs Prontas', desc: 'Vídeos de vendas testados com alta taxa de conversão.' },
              { icon: <ImgIcon size={15} />, bg: 'rgba(240,180,41,0.1)', color: '#f0b429', title: 'Criativos Validados', desc: 'Imagens e vídeos que já provaram resultados reais.' },
              { icon: <Globe size={15} />, bg: 'rgba(0,209,82,0.1)', color: '#00d152', title: 'Páginas de Venda', desc: 'PVs prontas + código HTML para customização.' },
              { icon: <CreditCard size={15} />, bg: 'rgba(229,9,20,0.1)', color: '#e50914', title: 'Plataformas', desc: 'Integração com as principais plataformas nacionais.' },
            ].map(item => (
              <div key={item.title} className="info-feature">
                <div
                  className="info-feat-icon"
                  style={{ background: item.bg, color: item.color }}
                >
                  {item.icon}
                </div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 5 }}>
                  {item.title}
                </div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: 'var(--txt-secondary)', lineHeight: 1.6 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <NapsterLogo size="md" />
        <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.18)', marginTop: 14 }}>
          Swipe File Exclusivo — Área de Membros Premium © 2025
        </p>
        <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.1)', marginTop: 4 }}>
          Conteúdo sigiloso e restrito a membros autorizados.
        </p>
      </footer>

      {/* ── MODAL ── */}
      {selectedOffer && (
        <OfferModal offer={selectedOffer} onClose={() => setSelectedOffer(null)} />
      )}
    </div>
  );
}

/* ══════════════════════════════════════════
   LOGIN PAGE
══════════════════════════════════════════ */
function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      if (username === 'Napster' && password === '#NapsterAcademy$') {
        onLogin();
      } else {
        setError('Credenciais inválidas. Verifique e tente novamente.');
        setLoading(false);
      }
    }, 1100);
  };

  return (
    <div className="login-root">
      <div className="login-glow-l" />
      <div className="login-glow-r" />
      <div className="login-grid-bg" />
      <div className="scan-line" />
      <Particles />

      {/* Decorative rings */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 0 }}>
        {[500, 700, 900].map((s, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: s, height: s, borderRadius: '50%',
            border: '1px solid rgba(229,9,20,0.06)',
            animation: `ring-breathe ${4 + i}s ease-in-out ${i * 1.5}s infinite`,
            transform: 'translate(-50%, -50%)',
            left: '50%', top: '50%',
          }} />
        ))}
      </div>

      {/* Logo above card */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginBottom: 36 }}>
        <div className="anim-fade-up" style={{ display: 'inline-block' }}>
          <NapsterLogo size="lg" />
        </div>
        <div className="anim-fade-up d2" style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 100, padding: '5px 14px',
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d152', boxShadow: '0 0 8px #00d152' }} />
            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: 2.5, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
              Área de Membros Exclusiva
            </span>
          </div>
        </div>
      </div>

      {/* Card */}
      <div className="login-card anim-fade-up d3">
        <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 20, fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: 5, letterSpacing: -0.3 }}>
          Bem-vindo de volta
        </h2>
        <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginBottom: 30 }}>
          Insira suas credenciais para acessar
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label className="login-field-label">Usuário</label>
            <div className="login-input-wrap">
              <User size={15} className="login-icon-l" />
              <input
                className="login-input"
                type="text"
                placeholder="Digite seu usuário"
                value={username}
                onChange={e => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label className="login-field-label">Senha</label>
            <div className="login-input-wrap">
              <Lock size={15} className="login-icon-l" />
              <input
                className="login-input"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ paddingRight: 44 }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-icon-r"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="login-error">
              <Shield size={13} style={{ flexShrink: 0 }} />
              {error}
            </div>
          )}

          <button
            className="login-btn"
            type="submit"
            disabled={loading}
            style={{ marginTop: 6 }}
          >
            {loading ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" style={{ animation: 'spin 0.7s linear infinite', flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" fill="none" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </svg>
                Verificando acesso...
              </>
            ) : (
              <>
                <Zap size={15} fill="#fff" />
                Acessar Agora
              </>
            )}
          </button>
        </form>

        <div style={{
          marginTop: 24, paddingTop: 20,
          borderTop: '1px solid rgba(255,255,255,0.05)',
          textAlign: 'center',
        }}>
          <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.2)', lineHeight: 1.7 }}>
            🔒 Acesso restrito a membros autorizados.<br />
            Conteúdo sigiloso e exclusivo.
          </p>
        </div>
      </div>

      {/* Bottom caption */}
      <div className="anim-fade-up d4" style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginTop: 28 }}>
        <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.15)' }}>
          Napster Academy © 2025 — Todos os direitos reservados
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   ROOT
══════════════════════════════════════════ */
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('napster_auth') === 'true') setIsLoggedIn(true);
  }, []);

  const login = () => {
    sessionStorage.setItem('napster_auth', 'true');
    setIsLoggedIn(true);
  };

  const logout = () => {
    sessionStorage.removeItem('napster_auth');
    setIsLoggedIn(false);
  };

  return isLoggedIn ? <Dashboard onLogout={logout} /> : <LoginPage onLogin={login} />;
}

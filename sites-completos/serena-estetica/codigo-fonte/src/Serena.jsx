import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, List, Minus, Plus, X } from '@phosphor-icons/react';
import { business, faqs, featuredPackage, formatPrice, testimonials, serviceGroups } from './content.js';

const navigation = [
  ['Depoimentos', '#depoimentos'],
  ['Tratamentos', '#tratamentos'],
  ['Valores', '#valores'],
  ['A Serena', '#sobre'],
  ['Contato', '#contato'],
];

function Brand() {
  return <a className="brand" href="#inicio" aria-label={`${business.name}, voltar ao início`}>
    <span className="brand-initial" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M20 32V16M20 24C9 24 7 16 8 8c8 0 13 5 12 16ZM20 30c0-11 5-17 13-17 1 9-3 16-13 17Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
    <span className="brand-name"><strong>Serena</strong><small>{business.descriptor}</small></span>
  </a>;
}

function ContactButton({ children = 'Agendar avaliação', className = '' }) {
  return <a className={`button button-primary ${className}`} href="#contato"><span>{children}</span><ArrowUpRight size={18} aria-hidden="true" /></a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    function onEscape(event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', onEscape);
    return () => document.removeEventListener('keydown', onEscape);
  }, [menuOpen]);

  return <header className="site-header" id="inicio">
    <div className="header-inner container">
      <Brand />
      <nav className="desktop-navigation" aria-label="Navegação principal">{navigation.map(([text, href]) => <a key={href} href={href}>{text}</a>)}</nav>
      <ContactButton className="header-action">Vamos conversar</ContactButton>
      <button className="menu-button" ref={menuButton} type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <List size={22} />}</button>
    </div>
    {menuOpen && <nav className="mobile-navigation" id="mobile-navigation" aria-label="Navegação para celular">{navigation.map(([text, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{text}<ArrowUpRight size={18} aria-hidden="true" /></a>)}<ContactButton>Agendar avaliação</ContactButton></nav>}
  </header>;
}

function Hero() {
  return <section className="hero container" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">Estética facial, corporal e bem-estar</p>
      <h1 id="hero-title">Um cuidado<br />que é <em>seu.</em></h1>
      <p className="hero-description">Cuidados faciais, rituais de bem-estar e atenção ao corpo. Conheça as opções e encontre seu próximo momento de autocuidado.</p>
      <div className="hero-actions"><ContactButton /><a className="quiet-link" href="#tratamentos">Explorar tratamentos <ArrowRight size={18} aria-hidden="true" /></a></div>
      <p className="hero-index"><span>01 / 03</span> Facial <span className="index-line" /> Bem-estar <span className="index-line" /> Corporal</p>
    </div>
    <div className="hero-visual">
      <img src="/images/serena/clara.webp" srcSet="/images/serena/clara-640.webp 640w, /images/serena/clara.webp 1024w" sizes="(max-width: 820px) 100vw, 590px" width="1024" height="1024" alt="Clara Monteiro, personagem fictícia gerada por IA, em um ambiente de tons claros." fetchPriority="high" />
      <span className="visual-signature" aria-hidden="true">Clara Monteiro<br /><small>Personagem criada por IA</small></span>
    </div>
  </section>;
}

function ResultCard({ result, clone }) {
  return <figure className="result-card testimonial-card" aria-hidden={clone || undefined}>
    <div className="testimonial-person"><img src={result.src} width="320" height="320" alt={result.alt} loading="lazy" draggable="false" /><div><strong>{result.name}</strong><span>{result.service}</span></div></div>
    <blockquote>“{result.quote}”</blockquote>
    <figcaption>Relato fictício · Retrato gerado por IA</figcaption>
  </figure>;
}

const carouselSpeed = 36;
const carouselPause = 3000;

// Três cópias da lista em sequência: a rolagem fica sempre na cópia do meio e,
// ao passar de metade de uma cópia para qualquer lado, volta um ciclo inteiro sem salto visível.
function ResultsCarousel({ items, moveRef }) {
  const trackRef = useRef(null);
  const cycleRef = useRef(0);
  const positionRef = useRef(0);
  const pendingRef = useRef(0);
  const pauseUntilRef = useRef(0);
  const hoverRef = useRef(false);
  const touchingRef = useRef(false);
  const dragRef = useRef(null);
  const sets = ['before', 'real', 'after'];

  function setPosition(value) {
    const cycle = cycleRef.current;
    let next = value;
    if (cycle) {
      if (next < cycle * .5) next += cycle;
      else if (next > cycle * 1.5) next -= cycle;
    }
    positionRef.current = next;
    trackRef.current.scrollLeft = next;
  }

  function pause() {
    pauseUntilRef.current = Date.now() + carouselPause;
  }

  useLayoutEffect(() => {
    const track = trackRef.current;
    const measure = () => {
      cycleRef.current = track.children[items.length].offsetLeft - track.children[0].offsetLeft;
      setPosition(cycleRef.current);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .2 });
    observer.observe(track);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    let previousTime;
    const animate = time => {
      const elapsed = Math.min(time - (previousTime ?? time), 50);
      previousTime = time;
      if (Math.abs(pendingRef.current) > .5) {
        const step = reducedMotion.matches ? pendingRef.current : pendingRef.current * Math.min(1, elapsed / 120);
        pendingRef.current -= step;
        setPosition(positionRef.current + step);
      } else if (visible && !document.hidden && !hoverRef.current && !touchingRef.current && !dragRef.current && Date.now() > pauseUntilRef.current && !reducedMotion.matches) {
        setPosition(positionRef.current + carouselSpeed * elapsed / 1000);
      }
      frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => { observer.disconnect(); window.cancelAnimationFrame(frame); };
  }, []);

  moveRef.current = direction => {
    pendingRef.current += direction * cycleRef.current / items.length;
    pause();
  };

  // Rolagem feita pela pessoa (toque ou trackpad): adota a posição do navegador.
  function handleScroll() {
    const track = trackRef.current;
    if (Math.abs(track.scrollLeft - positionRef.current) > 2) setPosition(track.scrollLeft);
  }

  function handlePointerDown(event) {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    dragRef.current = { id: event.pointerId, x: event.clientX };
    pendingRef.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function handlePointerMove(event) {
    if (dragRef.current?.id !== event.pointerId) return;
    setPosition(positionRef.current - (event.clientX - dragRef.current.x));
    dragRef.current.x = event.clientX;
  }

  function handlePointerEnd(event) {
    if (dragRef.current?.id !== event.pointerId) return;
    dragRef.current = null;
    pause();
  }

  function handleKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    moveRef.current(event.key === 'ArrowRight' ? 1 : -1);
  }

  return <div className="results-carousel" id="results-carousel" ref={trackRef} tabIndex="0" role="region" aria-roledescription="carrossel" aria-label="Depoimentos fictícios. Arraste ou use as setas do teclado para navegar."
    onScroll={handleScroll} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerEnd} onPointerCancel={handlePointerEnd}
    onPointerEnter={event => { if (event.pointerType === 'mouse') hoverRef.current = true; }} onPointerLeave={() => { hoverRef.current = false; }}
    onTouchStart={() => { touchingRef.current = true; pendingRef.current = 0; }} onTouchEnd={() => { touchingRef.current = false; pause(); }} onTouchCancel={() => { touchingRef.current = false; pause(); }} onKeyDown={handleKey}>
    {sets.flatMap(set => items.map((item, index) => <ResultCard key={`${set}-${item.id}`} result={item} number={index + 1} clone={set !== 'real'} />))}
  </div>;
}

function Results() {
  const moveRef = useRef(() => {});

  return <section className="results-section section" id="depoimentos" aria-labelledby="results-title">
    <div className="results-top container">
      <div className="section-heading"><p className="eyebrow">Depoimentos ilustrativos</p><h2 id="results-title">O cuidado também<br /><em>está nos detalhes.</em></h2><p>Exemplos de relatos para este template. Todas as pessoas e experiências desta seção são fictícias.</p></div>
      <div className="carousel-controls">
        <button className="carousel-button" type="button" aria-label="Depoimento anterior" aria-controls="results-carousel" onClick={() => moveRef.current(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
        <button className="carousel-button" type="button" aria-label="Próximo depoimento" aria-controls="results-carousel" onClick={() => moveRef.current(1)}><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
    <ResultsCarousel items={testimonials} moveRef={moveRef} />
    <p className="results-note container">Use as setas ou arraste para explorar os relatos demonstrativos.</p>
  </section>;
}

function Treatments() {
  return <section className="treatments-section section container" id="tratamentos" aria-labelledby="treatments-title">
    <div className="section-heading"><p className="eyebrow">O que você encontra aqui</p><h2 id="treatments-title">Cuidado em diferentes<br /><em>momentos da vida.</em></h2><p>Do cuidado com a pele aos tratamentos corporais, escolha o caminho que deseja conhecer.</p></div>
    <div className="treatment-list">{serviceGroups.map(group => <article className="treatment-row" key={group.id}>
      <span className="treatment-number">{group.number}</span>
      <div className="treatment-copy"><p className="eyebrow">{group.eyebrow}</p><h3>{group.title}</h3><p>{group.description}</p><div className="treatment-highlights">{group.highlights.map(item => <span key={item}>{item}</span>)}</div></div>
      <a className="round-link" href={`#${group.id}-valores`} aria-label={`Ver valores de ${group.eyebrow}`}><ArrowUpRight size={22} aria-hidden="true" /></a>
    </article>)}</div>
  </section>;
}

function FeaturedPackage() {
  return <section className="package-section container" aria-labelledby="package-title">
    <div className="package-main"><p className="eyebrow">Cuidado corporal em destaque</p><h2 id="package-title">Seu momento.<br /><em>Ritual Serena.</em></h2><p>Uma combinação de cuidados faciais e corporais para uma pausa completa.</p><ContactButton>Conversar sobre o Ritual Serena</ContactButton></div>
    <div className="package-details"><span className="package-initial" aria-hidden="true">S</span><p className="package-price">{formatPrice(featuredPackage.price)}</p><p className="package-price-label">Pacote Ritual Serena</p><ul>{featuredPackage.includes.map(item => <li key={item}>{item}</li>)}</ul></div>
  </section>;
}

function Prices() {
  return <section className="prices-section section container" id="valores" aria-labelledby="prices-title">
    <div className="section-heading"><p className="eyebrow">Serviços e valores</p><h2 id="prices-title">Encontre o cuidado<br /><em>que combina com você.</em></h2><p>Uma seleção de cuidados para explorar. Os preços abaixo são exemplos fictícios para demonstrar este template.</p></div>
    <div className="price-groups">{serviceGroups.map(group => <article className="price-group" id={`${group.id}-valores`} key={group.id}>
      <div className="price-group-heading"><span>{group.number}</span><div><p className="eyebrow">{group.eyebrow}</p><h3>{group.id === 'facial' ? 'Cuidados faciais' : group.id === 'bemestar' ? 'Bem-estar' : 'Cuidados corporais'}</h3></div></div>
      <ul>{group.services.map(item => <li key={item.name}><span>{item.name}{item.detail && <small>{item.detail}</small>}</span><strong>{formatPrice(item.price)}</strong></li>)}</ul>
    </article>)}</div>
    <p className="prices-note">Valores demonstrativos, sem oferta comercial ou disponibilidade de agendamento real.</p>
  </section>;
}

function About() {
  return <section className="about-section container" id="sobre" aria-labelledby="about-title">
    <div className="about-visual"><img src="/images/serena/clara.webp" srcSet="/images/serena/clara-640.webp 640w, /images/serena/clara.webp 1024w" sizes="(max-width: 620px) 100vw, (max-width: 820px) 45vw, 560px" width="1024" height="1024" alt="Retrato de Clara Monteiro, personagem fictícia criada por inteligência artificial" loading="lazy" /></div>
    <div className="about-copy"><p className="eyebrow">Por trás do cuidado</p><h2 id="about-title">Clara<br /><em>Monteiro.</em></h2><span className="fiction-label">Profissional fictícia · Retrato gerado por IA</span><p>Um olhar atento para cada história. Na proposta da Serena, o cuidado começa com uma conversa e respeita o tempo de cada pessoa.</p><p>Um espaço para desacelerar, conhecer possibilidades e transformar o autocuidado em parte da rotina.</p><a className="quiet-link" href="#tratamentos">Conheça a proposta Serena <ArrowUpRight size={17} aria-hidden="true" /></a></div>
  </section>;
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return <section className="faq-section container" aria-labelledby="faq-title">
    <div className="faq-heading"><p className="eyebrow">Antes de agendar</p><h2 id="faq-title">Ainda tem<br /><em>dúvidas?</em></h2><p>Algumas respostas para ajudar você a dar o primeiro passo.</p></div>
    <div className="faq-list">{faqs.map((item, index) => <article className="faq-item" key={item.question}>
      <h3><button id={`faq-button-${index}`} type="button" aria-expanded={openIndex === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex(value => value === index ? -1 : index)}><span>{item.question}</span>{openIndex === index ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}</button></h3>
      <div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-button-${index}`} hidden={openIndex !== index}><p>{item.answer}</p></div>
    </article>)}</div>
  </section>;
}

function Contact() {
  const dialog = useRef(null);
  const [summary, setSummary] = useState('');
  const [feedback, setFeedback] = useState('');
  function prepare(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSummary(`Olá! Meu nome é ${String(data.get('name')).trim()}. Gostaria de conhecer mais sobre ${data.get('interest')}.${data.get('message') ? `\n${String(data.get('message')).trim()}` : ''}`);
    setFeedback('Mensagem preparada. Nenhum dado foi enviado.');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(summary); setFeedback('Mensagem copiada. Nenhum agendamento foi realizado.'); }
    catch { setFeedback('Selecione e copie o texto da mensagem abaixo.'); }
  }
  return <>
    <section className="contact-section" id="contato" aria-labelledby="contact-title"><div className="contact-inner container">
      <p className="eyebrow">Seu próximo momento</p><h2 id="contact-title">Vamos conversar sobre<br /><em>o seu cuidado?</em></h2><p>Explore os cuidados e experimente preparar uma mensagem para uma primeira conversa.</p>
      <button className="button button-primary" type="button" onClick={() => { setSummary(''); setFeedback(''); dialog.current?.showModal(); }}>Experimentar agendamento <ArrowUpRight size={18} aria-hidden="true" /></button>
      <span className="contact-location">Demonstração: nenhum dado será enviado ou horário reservado.</span>
    </div></section>
    <dialog className="contact-dialog" ref={dialog} aria-labelledby="dialog-title">
      <div className="dialog-top"><p className="eyebrow">Uma primeira conversa</p><button type="button" className="dialog-close" aria-label="Fechar formulário" onClick={() => dialog.current.close()}><X size={22} /></button></div>
      <h2 id="dialog-title">Um tempo <em>para você.</em></h2><p className="dialog-note">Formulário demonstrativo. As informações ficam somente nesta página.</p>
      <form onSubmit={prepare}>
        <label>Como podemos chamar você?<input name="name" autoComplete="given-name" placeholder="Seu nome" required minLength={2} maxLength={80} /></label>
        <label>Qual cuidado você quer conhecer?<select name="interest" defaultValue="" required><option value="" disabled>Selecione uma opção</option>{serviceGroups.map(group => <option key={group.id}>{group.eyebrow}</option>)}<option>Ritual Serena</option></select></label>
        <label>Quer contar um pouco mais? <span>(opcional)</span><textarea name="message" rows={3} maxLength={500} /></label>
        <button className="button button-primary" type="submit">Preparar mensagem <ArrowRight size={18} aria-hidden="true" /></button>
      </form>
      {summary && <div className="prepared-message"><label htmlFor="message-summary">Sua mensagem</label><textarea id="message-summary" readOnly value={summary} rows={4} /><button type="button" className="quiet-link" onClick={copy}>Copiar mensagem</button></div>}
      <p className="dialog-feedback" role="status">{feedback}</p>
    </dialog>
  </>;
}

export default function Serena() {
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo"><Hero /><Results /><Treatments /><FeaturedPackage /><Prices /><About /><FAQ /><Contact /></main>
    <footer className="site-footer container"><Brand /><div className="template-label">Template demonstrativo</div><p>© {new Date().getFullYear()} Serena Estética. Marca, pessoas, valores e relatos fictícios.<br />Retratos gerados por IA. Nenhum agendamento real é realizado.</p><a className="back-to-top" href="#inicio">Voltar ao início <ArrowUpRight size={16} aria-hidden="true" /></a></footer>
  </>;
}

"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Compass, Layers3, Menu, ShieldCheck, X } from "lucide-react";
import "./presentation.css";

const pillars = [
  { n: "01", title: "Observar", text: "Organizar informações públicas e construir uma leitura consistente do território.", icon: Compass },
  { n: "02", title: "Pesquisar", text: "Planejar pesquisas presenciais e digitais com método, amostragem e supervisão.", icon: Layers3 },
  { n: "03", title: "Interpretar", text: "Transformar evidências verificadas em análises claras, comparáveis e úteis.", icon: ShieldCheck },
];

const layers = [
  ["01", "Observatório municipal", "Indicadores, documentos e informações públicas com origem identificada."],
  ["02", "Operação de pesquisa", "Planejamento, coleta multimodo, supervisão e controle de qualidade."],
  ["03", "Inteligência territorial", "Leitura por regiões, recortes geográficos e comparação entre territórios."],
  ["04", "Governança e auditoria", "Permissões, histórico de alterações, critérios e rastreabilidade."],
];

function Brand() {
  return <a className="cl-brand" href="#" aria-label="CIVLUMA — início">
    <svg className="cl-brand-symbol" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <path d="M30.5 7.5H15.8C10.3 7.5 6 11.8 6 17.3v7.4c0 5.5 4.3 9.8 9.8 9.8h14.7" stroke="currentColor" strokeWidth="1.7"/>
      <path d="M17 14.2h18.8M17 21h13.5M17 27.8h18.8" stroke="currentColor" strokeWidth="1.35"/>
      <path d="M30.5 7.5v27" stroke="currentColor" strokeWidth="1.1" opacity=".45"/>
    </svg>
    <span><strong>CIVLUMA</strong><small>INTELIGÊNCIA MUNICIPAL</small></span>
  </a>;
}

function TerritoryGraphic() {
  return <div className="cl-territory">
    <div className="cl-map-top"><span>ATLAS CIVLUMA <i> / </i> ESTUDO 001</span><span className="cl-map-live"><b/> RECORTE PILOTO</span></div>
    <div className="cl-map-art">
      <svg viewBox="0 0 620 560" role="img" aria-label="Ilustração cartográfica abstrata de território urbano, sem representar limites geográficos oficiais">
        <defs>
          <pattern id="cl-grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="#AFC2D0" strokeOpacity=".12" strokeWidth=".7"/></pattern>
          <linearGradient id="cl-route" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#E4D7B8"/><stop offset="1" stopColor="#91B2C5"/></linearGradient>
        </defs>
        <rect width="620" height="560" fill="url(#cl-grid)"/>
        <g fill="none" stroke="#A9BECC" strokeOpacity=".23" strokeWidth="1">
          <path d="M-30 88C74 28 120 112 204 70S351 6 440 58s120 20 220-24"/>
          <path d="M-30 112C75 52 126 136 210 94s144-64 230-12 123 20 220-24"/>
          <path d="M-30 136C77 76 132 160 216 118s146-64 232-12 125 20 220-24"/>
          <path d="M-30 160C79 100 138 184 222 142s148-64 234-12 127 20 220-24"/>
          <path d="M-30 184C81 124 144 208 228 166s150-64 236-12 129 20 220-24"/>
          <path d="M-50 365C40 292 130 352 218 314s126-88 226-54 120 58 226 4"/>
          <path d="M-50 389C44 316 134 376 222 338s128-88 230-54 122 58 228 4"/>
          <path d="M-50 413C48 340 138 400 226 362s130-88 234-54 124 58 230 4"/>
          <path d="M-50 437C52 364 142 424 230 386s132-88 238-54 126 58 232 4"/>
          <path d="M-50 461C56 388 146 448 234 410s134-88 242-54 128 58 234 4"/>
          <path d="M88 -30C44 64 125 115 91 202S42 346 108 430s50 92 15 170"/>
          <path d="M112 -30C68 64 149 115 115 202S66 346 132 430s50 92 15 170"/>
          <path d="M136 -30C92 64 173 115 139 202S90 346 156 430s50 92 15 170"/>
          <path d="M460 -30C416 64 497 115 463 202S414 346 480 430s50 92 15 170"/>
          <path d="M484 -30C440 64 521 115 487 202S438 346 504 430s50 92 15 170"/>
        </g>
        <g fill="none" stroke="#D7E0E4" strokeOpacity=".34" strokeWidth="1.2">
          <path d="M-15 260L635 176M-15 280L635 196M-15 300L635 216M-15 320L635 236"/>
          <path d="M180 -20L270 580M202 -20L292 580M224 -20L314 580"/>
          <path d="M390 -20L300 580M414 -20L324 580M438 -20L348 580"/>
        </g>
        <path d="M-10 450C94 402 139 450 215 386S334 246 403 284s105 95 227-10" fill="none" stroke="url(#cl-route)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="2 0"/>
        <path d="M-10 450C94 402 139 450 215 386S334 246 403 284s105 95 227-10" fill="none" stroke="#E5D8BB" strokeOpacity=".4" strokeWidth="15" strokeLinecap="round"/>
        <g><circle cx="216" cy="386" r="14" fill="#E4D7B8" fillOpacity=".12"/><circle cx="216" cy="386" r="5" fill="#E4D7B8"/><circle cx="216" cy="386" r="2" fill="#152D42"/></g>
        <g fill="#D7E1E7" fontFamily="Arial,sans-serif" fontSize="9" letterSpacing="2">
          <text x="42" y="54">ZONA NORTE</text><text x="438" y="130">EIXO URBANO</text><text x="402" y="474">ZONA SUL</text><text x="48" y="500">LEITURA TERRITORIAL</text>
        </g>
        <g transform="translate(216 386)"><path d="M0 -42V-18M-42 0H-18M18 0H42M0 18V42" stroke="#E4D7B8" strokeWidth="1" strokeOpacity=".75"/><circle r="24" fill="none" stroke="#E4D7B8" strokeOpacity=".4"/></g>
      </svg>
      <div className="cl-map-pin"><span className="cl-pin-dot"/><span><b>SÃO BERNARDO DO CAMPO</b><small>MUNICÍPIO-PILOTO · SP</small></span></div>
      <div className="cl-map-coord">23° S <span>·</span> REGIÃO METROPOLITANA DE SÃO PAULO</div>
    </div>
    <div className="cl-map-bottom"><span>01 <i>/</i> TERRITÓRIO INICIAL</span><span>CARTOGRAFIA CONCEITUAL — NÃO É MAPA OFICIAL</span></div>
  </div>;
}

export default function PresentationHome() {
  const [mobile, setMobile] = useState(false);
  return <main className="cl-site">
    <div className="cl-topline"><div className="cl-wrap"><span>PROJETO DE INTELIGÊNCIA MUNICIPAL</span><span>BRASIL <i> / </i> SÃO PAULO</span></div></div>
    <header className="cl-header"><div className="cl-wrap cl-header-inner">
      <Brand/>
      <nav className={mobile ? "cl-nav cl-nav-open" : "cl-nav"} aria-label="Navegação principal">
        <a href="#visao" onClick={()=>setMobile(false)}>Visão</a><a href="#metodo" onClick={()=>setMobile(false)}>Metodologia</a><a href="#plataforma" onClick={()=>setMobile(false)}>Plataforma</a><a href="#territorio" onClick={()=>setMobile(false)}>Território</a>
      </nav>
      <a className="cl-header-link" href="#projeto">Apresentação institucional <ArrowUpRight size={15}/></a>
      <button className="cl-menu" aria-label={mobile ? "Fechar menu" : "Abrir menu"} aria-expanded={mobile} onClick={()=>setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</button>
    </div></header>

    <section className="cl-hero" id="visao"><div className="cl-wrap cl-hero-grid">
      <div className="cl-hero-copy">
        <div className="cl-kicker"><span/> UMA NOVA LEITURA SOBRE AS CIDADES</div>
        <h1>A cidade é complexa.<br/><em>A inteligência precisa<br/>estar à altura.</em></h1>
        <p className="cl-hero-lead">A CIVLUMA nasce para aproximar pesquisa, dados públicos e inteligência territorial em uma estrutura de trabalho rigorosa, transparente e replicável.</p>
        <div className="cl-hero-actions"><a href="#plataforma" className="cl-btn-primary">Conheça a proposta <ArrowUpRight size={16}/></a><a href="#metodo" className="cl-link-arrow">Como trabalhamos <ArrowRight size={16}/></a></div>
        <div className="cl-hero-index"><span>01 <i>/</i> MUNICÍPIO-PILOTO</span><strong>SÃO BERNARDO DO CAMPO <small>· SP</small></strong></div>
      </div>
      <div className="cl-hero-art"><TerritoryGraphic/></div>
    </div></section>

    <section className="cl-intro" id="projeto"><div className="cl-wrap cl-intro-grid">
      <div><span className="cl-section-no">CIVLUMA <i>—</i> 001</span><h2>Informação existe.<br/><em>O desafio é compreendê-la.</em></h2></div>
      <div className="cl-intro-copy"><p>Uma cidade não cabe em um único indicador. Para entendê-la, é preciso conectar fontes, ouvir pessoas, observar diferenças territoriais e reconhecer os limites de cada informação.</p><p>É essa capacidade de leitura integrada que a CIVLUMA está construindo — começando por São Bernardo do Campo.</p></div>
    </div></section>

    <section className="cl-pillars"><div className="cl-wrap">
      <div className="cl-section-head"><div><span className="cl-section-no">01 <i>/</i> PROPÓSITO</span><h2>Três frentes.<br/><em>Uma visão de conjunto.</em></h2></div><p>O trabalho combina observação, pesquisa e análise. Nenhuma dessas frentes, isoladamente, conta a história inteira.</p></div>
      <div className="cl-pillar-grid">{pillars.map(item=>{const Icon=item.icon;return <article className="cl-pillar" key={item.n}><div className="cl-pillar-top"><span>{item.n}</span><Icon size={22} strokeWidth={1.35}/></div><h3>{item.title}</h3><p>{item.text}</p><span className="cl-pillar-rule"/></article>})}</div>
    </div></section>

    <section className="cl-method" id="metodo"><div className="cl-wrap cl-method-grid">
      <div className="cl-method-heading"><span className="cl-section-no">02 <i>/</i> MÉTODO</span><h2>Da pergunta<br/>à evidência.</h2><p>Pesquisa não é apenas coletar respostas. É definir o que se quer conhecer, escolher como observar e demonstrar a qualidade do que foi produzido.</p></div>
      <div className="cl-method-steps">
        <article><span>01</span><div><h3>Desenho</h3><p>Objetivos, população, amostra, questionário e critérios de campo.</p></div><small>PLANEJAMENTO</small></article>
        <article><span>02</span><div><h3>Coleta multimodo</h3><p>Operações presenciais e digitais, com procedimentos próprios para cada canal.</p></div><small>CAMPO + INTERNET</small></article>
        <article><span>03</span><div><h3>Controle de qualidade</h3><p>Supervisão, consistência, auditoria e tratamento transparente das respostas.</p></div><small>VALIDAÇÃO</small></article>
        <article><span>04</span><div><h3>Análise</h3><p>Leitura contextualizada, documentação metodológica e apresentação dos limites.</p></div><small>INTELIGÊNCIA</small></article>
      </div>
    </div></section>

    <section className="cl-platform" id="plataforma"><div className="cl-wrap">
      <div className="cl-section-head"><div><span className="cl-section-no">03 <i>/</i> PLATAFORMA</span><h2>Uma base comum.<br/><em>Módulos que se conectam.</em></h2></div><p>A arquitetura proposta reúne as etapas do trabalho em um só ambiente, com origem dos dados e responsabilidades identificadas.</p></div>
      <div className="cl-layer-list">{layers.map(([n,title,desc])=><article className="cl-layer" key={n}><span className="cl-layer-n">{n}</span><h3>{title}</h3><p>{desc}</p><span className="cl-layer-state">ARQUITETURA PROPOSTA</span><ArrowUpRight size={17}/></article>)}</div>
      <p className="cl-platform-note"><span/> A plataforma está em desenvolvimento. Os módulos acima representam a arquitetura do produto, não funcionalidades já disponíveis em produção.</p>
    </div></section>

    <section className="cl-pilot" id="territorio"><div className="cl-wrap cl-pilot-grid">
      <div><span className="cl-section-no">04 <i>/</i> TERRITÓRIO</span><h2>Um primeiro município.<br/><em>Uma arquitetura para muitos.</em></h2><p>São Bernardo do Campo será o território inicial para testar a metodologia, consolidar os processos e amadurecer a plataforma. A expansão para outras cidades virá com uma base técnica e operacional documentada.</p><div className="cl-pilot-stamp"><span>PROJETO-PILOTO</span><strong>SÃO BERNARDO<br/>DO CAMPO</strong><small>ESTADO DE SÃO PAULO · BRASIL</small></div></div>
      <div className="cl-pilot-aside"><div className="cl-pilot-line"/><span className="cl-section-no">ESCALA COM MÉTODO</span><h3>Primeiro, profundidade.<br/>Depois, abrangência.</h3><p>Não se trata de replicar um painel de indicadores. Trata-se de construir um processo que possa ser aplicado a diferentes realidades municipais, respeitando as particularidades de cada território.</p><div className="cl-pilot-steps"><span><b>01</b> Validar no município-piloto</span><span><b>02</b> Documentar método e operação</span><span><b>03</b> Expandir com consistência</span></div></div>
    </div></section>

    <section className="cl-close"><div className="cl-wrap cl-close-inner"><span className="cl-section-no">CIVLUMA <i>/</i> INTELIGÊNCIA MUNICIPAL</span><h2>Compreender melhor<br/><em>para decidir com clareza.</em></h2><p>Uma iniciativa em desenvolvimento para elevar a qualidade da leitura sobre as cidades.</p><a href="#visao" className="cl-btn-light">Voltar ao início <ArrowUpRight size={16}/></a></div></section>

    <footer className="cl-footer"><div className="cl-wrap"><div className="cl-footer-main"><Brand/><p>Pesquisa, dados e inteligência territorial.<br/>São Bernardo do Campo · São Paulo · Brasil</p></div><div className="cl-footer-bottom"><span>© 2026 CIVLUMA</span><span>APRESENTAÇÃO INSTITUCIONAL · VERSÃO CONCEITUAL</span><span>PROJETO EM DESENVOLVIMENTO</span></div></div></footer>
  </main>;
}

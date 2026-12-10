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
  const mapUrl = "https://www.openstreetmap.org/export/embed.html?bbox=-46.75%2C-23.86%2C-46.38%2C-23.52&layer=mapnik&marker=-23.69%2C-46.565";
  return <div className="cl-territory">
    <div className="cl-map-top">
      <span>ATLAS CIVLUMA <i> / </i> SÃO BERNARDO DO CAMPO</span>
      <span className="cl-map-live"><b/> RECORTE PILOTO</span>
    </div>
    <div className="cl-map-art">
      <iframe
        className="cl-map-frame"
        src={mapUrl}
        title="Mapa interativo de São Bernardo do Campo e municípios do entorno"
        loading="lazy"
        allowFullScreen
      />
      <div className="cl-map-vignette" aria-hidden="true"/>
      <div className="cl-map-location-card">
        <span className="cl-pin-dot"/>
        <span><b>SÃO BERNARDO DO CAMPO</b><small>MUNICÍPIO-PILOTO · SP</small></span>
      </div>
      <div className="cl-map-coord">23° 41′ S <span>·</span> 46° 33′ W</div>
      <div className="cl-map-interaction">MAPA INTERATIVO <span>·</span> ZOOM E NAVEGAÇÃO</div>
    </div>
    <div className="cl-map-bottom">
      <span>01 <i>/</i> TERRITÓRIO INICIAL</span>
      <span>BASE CARTOGRÁFICA © OPENSTREETMAP CONTRIBUTORS</span>
    </div>
  </div>;
}

export default function PresentationHome() {
  const [mobile, setMobile] = useState(false);
  return <main className="cl-site">
    <div className="cl-topline"><div className="cl-wrap"><span>PROJETO DE INTELIGÊNCIA MUNICIPAL</span><span>BRASIL <i> / </i> SÃO PAULO</span></div></div>
    <header className="cl-header"><div className="cl-wrap cl-header-inner">
      <Brand/>
      <nav className={mobile ? "cl-nav cl-nav-open" : "cl-nav"} aria-label="Navegação principal">
        <a href="#visao" onClick={()=>setMobile(false)}>Visão</a><a href="/estudos" onClick={()=>setMobile(false)}>Estudos</a><a href="#metodo" onClick={()=>setMobile(false)}>Metodologia</a><a href="#plataforma" onClick={()=>setMobile(false)}>Plataforma</a><a href="#territorio" onClick={()=>setMobile(false)}>Território</a>
      </nav>
      <a className="cl-header-link" href="/estudos">Centro de estudos <ArrowUpRight size={15}/></a>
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

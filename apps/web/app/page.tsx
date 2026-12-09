"use client";

import { useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Building2, Check,
  ChevronRight, ClipboardList, Database, Fingerprint, Globe2, Layers3,
  LockKeyhole, MapPin, MapPinned, Menu, MonitorCheck, ScanSearch,
  ShieldCheck, Users, X
} from "lucide-react";
import "./presentation.css";

type Pane = "visao" | "pesquisa" | "fontes";
const modules = [
  { id: "observatorio", number: "01", title: "Observatório municipal", subtitle: "Dados públicos, despesas, contratos e indicadores com rastreabilidade.", Icon: Building2, state: "FUNDAÇÃO" },
  { id: "pesquisas", number: "02", title: "Pesquisa multimodo", subtitle: "Operações presenciais, digitais e telefônicas em uma estrutura única.", Icon: ClipboardList, state: "EM DESENVOLVIMENTO" },
  { id: "territorio", number: "03", title: "Inteligência territorial", subtitle: "Leituras geográficas, regiões e comparações entre municípios.", Icon: MapPinned, state: "PLANEJADO" },
  { id: "governanca", number: "04", title: "Governança de dados", subtitle: "Fontes verificáveis, acesso segregado e registros de auditoria.", Icon: ShieldCheck, state: "FUNDAÇÃO" }
] as const;

function Logo() {
  return <div className="pr-logo">
    <span className="pr-logo-mark"><span>C</span></span>
    <span className="pr-logo-word"><strong>CIVLUMA</strong><small>INTELIGÊNCIA PÚBLICA</small></span>
  </div>;
}

function DemoPanel() {
  const [pane, setPane] = useState<Pane>("visao");
  return <div className="pr-demo">
    <div className="pr-demo-head">
      <span className="pr-mini-logo">C</span><span className="pr-demo-headname">CIVLUMA <span>/</span> PLATAFORMA</span>
      <span className="pr-demo-status"><span/> VISUALIZAÇÃO CONCEITUAL</span>
    </div>
    <div className="pr-demo-body">
      <div className="pr-demo-side">
        {([{id:"visao",name:"Visão geral",Icon:Layers3},{id:"pesquisa",name:"Pesquisas",Icon:ClipboardList},{id:"fontes",name:"Fontes oficiais",Icon:Database}] as const).map(tab => {
          const Icon = tab.Icon;
          return <button key={tab.id} onClick={() => setPane(tab.id)} aria-pressed={pane===tab.id} className={pane===tab.id?"pr-demo-tab active":"pr-demo-tab"}><Icon size={14}/><span>{tab.name}</span></button>;
        })}
      </div>
      <div className="pr-demo-content">
        <div className="pr-demo-kicker">SÃO BERNARDO DO CAMPO · SP</div>
        {pane==="visao" && <>
          <div className="pr-demo-title">Panorama municipal <span>↗</span></div>
          <p className="pr-demo-description">Estrutura pronta para receber indicadores verificados.</p>
          <div className="pr-demo-stats">
            {[["MUNICÍPIO PILOTO","01"],["PESQUISAS REALIZADAS","—"],["INDICADORES IMPORTADOS","—"]].map((s) => <div key={s[0]}><small>{s[0]}</small><strong>{s[1]}</strong></div>)}
          </div>
          <div className="pr-demo-graph">
            <div className="pr-demo-charttitle">Painel de séries temporais <span>Aguardando fonte oficial</span></div>
            <div className="pr-demo-empty-graph"><BarChart3 size={26}/><span>Os gráficos aparecem após a integração e validação dos dados</span></div>
          </div>
        </>}
        {pane==="pesquisa" && <>
          <div className="pr-demo-title">Instituto de pesquisa <span>↗</span></div>
          <p className="pr-demo-description">Fluxo desenhado para pesquisa presencial e internet.</p>
          <div className="pr-demo-steps">
            {[["01","Desenho amostral","População, método e quotas"],["02","Coleta multimodo","Campo e formulário digital"],["03","Auditoria","Validação antes da análise"]].map(s=><div key={s[0]}><i>{s[0]}</i><span><strong>{s[1]}</strong><small>{s[2]}</small></span><Check size={14}/></div>)}
          </div>
          <p className="pr-demo-disclaimer">Fluxo planejado · Coleta de campo ainda não disponível</p>
        </>}
        {pane==="fontes" && <>
          <div className="pr-demo-title">Catálogo de fontes <span>↗</span></div>
          <p className="pr-demo-description">Referências institucionais para integração posterior.</p>
          <div className="pr-demo-sources">{[["IBGE","Demografia e indicadores"],["TCE-SP","Gestão e contas públicas"],["PNCP","Contratações públicas"],["TSE","Histórico eleitoral"]].map(s=><div key={s[0]}><Database size={16}/><span><strong>{s[0]}</strong><small>{s[1]}</small></span><span className="pr-source-label">CATALOGADO</span></div>)}</div>
        </>}
      </div>
    </div>
    <div className="pr-demo-footer"><span><LockKeyhole size={12}/> Prévia sem dados pessoais</span><span>PROTÓTIPO INSTITUCIONAL 01 / 2026</span></div>
  </div>;
}

export default function PresentationHome() {
  const [mobile, setMobile] = useState(false);
  return <main className="pr-site">
    <header className="pr-header"><div className="pr-container pr-header-inner">
      <a href="#" aria-label="CIVLUMA início"><Logo/></a>
      <nav className={mobile?"pr-nav mobile-open":"pr-nav"} aria-label="Navegação"><a href="#plataforma" onClick={()=>setMobile(false)}>A plataforma</a><a href="#metodologia" onClick={()=>setMobile(false)}>Metodologia</a><a href="#expansao" onClick={()=>setMobile(false)}>Expansão</a></nav>
      <a className="pr-header-cta" href="#plataforma">Explorar a visão <ArrowUpRight size={16}/></a>
      <button aria-label={mobile?"Fechar menu":"Abrir menu"} aria-expanded={mobile} className="pr-hamburger" onClick={()=>setMobile(!mobile)}>{mobile?<X size={22}/>:<Menu size={22}/>}</button>
    </div></header>
    <section className="pr-hero">
      <div className="pr-hero-orbit pr-orbit1"/><div className="pr-hero-orbit pr-orbit2"/>
      <div className="pr-container pr-hero-inner">
        <div className="pr-hero-copy">
          <span className="pr-eyebrow"><span className="pr-eyebrow-line"/> CIVLUMA — VISÃO INSTITUCIONAL</span>
          <h1>Entender uma cidade.<br/><em>Transformar informação</em><br/>em inteligência.</h1>
          <p>Uma nova infraestrutura de pesquisa, dados e análise municipal. Desenvolvida para enxergar a realidade das cidades com método, profundidade e responsabilidade.</p>
          <div className="pr-hero-actions"><a className="pr-button-light" href="#plataforma">Conhecer a plataforma <ArrowUpRight size={18}/></a><a className="pr-text-link" href="#metodologia">Nossa metodologia <ChevronRight size={17}/></a></div>
          <div className="pr-hero-bottom"><span>01 — MUNICÍPIO PILOTO</span><strong>SÃO BERNARDO DO CAMPO <span>· SP</span></strong></div>
        </div>
        <div className="pr-hero-visual" aria-hidden="true"><div className="pr-hero-shape"><div className="pr-hero-shape-middle"><span>C</span></div></div><div className="pr-hero-visual-label">PESQUISA <b>•</b> DADOS <b>•</b> ANÁLISE</div></div>
      </div>
    </section>
    <div className="pr-strip"><div className="pr-container pr-strip-inner"><span>INTELIGÊNCIA MUNICIPAL</span><span>RIGOR METODOLÓGICO</span><span>TECNOLOGIA PRÓPRIA</span><span>VISÃO NACIONAL</span></div></div>

    <section className="pr-section pr-platform" id="plataforma"><div className="pr-container">
      <div className="pr-section-heading"><div><span className="pr-overline">01 / PRODUTO</span><h2>Uma plataforma.<br/><span>Várias dimensões da cidade.</span></h2></div><p>Um ambiente de trabalho para integrar pesquisas, indicadores e informações oficiais sem perder a origem de cada dado.</p></div>
      <div className="pr-platform-layout"><DemoPanel/><aside className="pr-platform-aside"><div className="pr-side-line"/><span className="pr-overline">PLATAFORMA CIVLUMA</span><h3>Clareza para decisões complexas.</h3><p>Dados auditáveis, informação organizada por município e instrumentos de pesquisa projetados para operar tanto no campo quanto na internet.</p><div className="pr-side-features"><div><Fingerprint size={18}/><span>Rastreabilidade<br/>de informações</span></div><div><MonitorCheck size={18}/><span>Ambiente modular<br/>e expansível</span></div><div><ShieldCheck size={18}/><span>Governança e<br/>controle de acesso</span></div></div><span className="pr-proto-pill">Demonstração conceitual, não resultados de pesquisa</span></aside></div>
    </div></section>

    <section className="pr-section pr-modules"><div className="pr-container">
      <div className="pr-section-heading"><div><span className="pr-overline">02 / ARQUITETURA</span><h2>Quatro pilares.<br/><span>Uma visão integrada.</span></h2></div><p>O sistema cresce por módulos e mantém uma base comum de dados, identidade e metodologia.</p></div>
      <div className="pr-module-grid">{modules.map((m)=>{const I=m.Icon; return <article key={m.id} className="pr-module"><div className="pr-module-top"><span>{m.number} / 04</span><I size={24} strokeWidth={1.4}/></div><h3>{m.title}</h3><p>{m.subtitle}</p><div className="pr-module-bottom"><small>{m.state}</small><ArrowUpRight size={16}/></div></article>;})}</div>
    </div></section>

    <section className="pr-method" id="metodologia"><div className="pr-container pr-method-layout">
      <div className="pr-method-copy"><span className="pr-overline">03 / METODOLOGIA</span><h2>Pesquisa de verdade.<br/><em>Em campo e na internet.</em></h2><p>Não tratamos uma enquete aberta como retrato estatístico de uma cidade. A CIVLUMA está sendo projetada para planejar amostras, registrar o modo de coleta e auditar entrevistas antes de produzir resultados.</p><a href="#expansao" className="pr-method-link">Conheça a estratégia de expansão <ArrowUpRight size={16}/></a></div>
      <div className="pr-method-cards">
        <div><div className="pr-method-icon"><Users size={22}/></div><strong>Presencial</strong><p>Entrevistadores, supervisão, recortes territoriais e validação de campo.</p><small>F2F / PLANEJADO</small></div>
        <div><div className="pr-method-icon"><Globe2 size={22}/></div><strong>Digital</strong><p>Questionários online, critérios de recrutamento e controles de qualidade.</p><small>CAWI / PLANEJADO</small></div>
        <div><div className="pr-method-icon"><ScanSearch size={22}/></div><strong>Auditável</strong><p>Metodologia documentada, indicadores verificáveis e revisão humana.</p><small>GOVERNANÇA / EM CONSTRUÇÃO</small></div>
      </div>
    </div></section>

    <section className="pr-expansion" id="expansao"><div className="pr-container pr-expansion-inner"><div><span className="pr-overline">04 / VISÃO DE FUTURO</span><h2>Começamos em<br/>São Bernardo.<br/><em>Pensamos no Brasil.</em></h2><p>O primeiro município é nosso laboratório de produto. A arquitetura está sendo organizada para atender outras cidades sem reconstruir a plataforma.</p></div><div className="pr-expansion-graphic"><div className="pr-expansion-ring ring-one"/><div className="pr-expansion-ring ring-two"/><div className="pr-expansion-ring ring-three"/><div className="pr-expansion-center"><MapPin size={21}/><strong>SBC</strong><small>PILOTO</small></div><span className="pr-expansion-annotation annotation-one">ORIGEM / 3548708</span><span className="pr-expansion-annotation annotation-two">EXPANSÃO NACIONAL</span></div></div></section>

    <footer className="pr-footer"><div className="pr-container"><div className="pr-footer-main"><Logo/><div><span>INTELIGÊNCIA PARA COMPREENDER CIDADES.</span><p>Projeto em desenvolvimento · Apresentação institucional do produto</p></div></div><div className="pr-footer-bottom"><span>© 2026 CIVLUMA</span><span>Pesquisa · Dados · Inteligência Pública</span><span>Prévia para sócios — sem dados simulados como fatos</span></div></div></footer>
  </main>;
}

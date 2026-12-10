"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowRight, ArrowUpRight, BarChart3, BookOpen, Check,
  ChevronRight, ClipboardCheck, Compass, Database, FileSearch, Globe2,
  Layers3, MapPinned, Menu, MessageCircle, Radio, ShieldCheck, Sparkles,
  Users, X,
} from "lucide-react";
import "./presentation.css";

type CollectionMode = "presencial" | "digital";

const pillars = [
  { n: "01", title: "Observatório", text: "Indicadores e documentos públicos organizados com fonte, período e contexto.", icon: Database, tag: "DADOS E FONTES" },
  { n: "02", title: "Pesquisa de campo", text: "Escuta presencial e digital com questionários claros, amostragem e supervisão.", icon: Users, tag: "VOZ DA POPULAÇÃO" },
  { n: "03", title: "Inteligência territorial", text: "Leitura por bairros e regiões para compreender diferenças que a média esconde.", icon: MapPinned, tag: "CIDADE E TERRITÓRIO" },
  { n: "04", title: "Governança", text: "Rastreabilidade, proteção de dados e critérios públicos para cada conclusão.", icon: ShieldCheck, tag: "MÉTODO E CONFIANÇA" },
];

const steps = [
  { n: "01", title: "Perguntar", text: "Definir o que precisa ser conhecido e por que essa pergunta importa.", icon: Compass },
  { n: "02", title: "Observar", text: "Consultar fontes públicas e ouvir moradores por canais adequados.", icon: FileSearch },
  { n: "03", title: "Verificar", text: "Conferir consistência, cobertura, origem e limites das informações.", icon: ClipboardCheck },
  { n: "04", title: "Explicar", text: "Publicar análises compreensíveis, com método e contexto.", icon: BookOpen },
];

function Brand() {
  return <Link className="cl-brand" href="/" aria-label="CIVLUMA — início">
    <svg className="cl-brand-symbol" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <path d="M30.5 7.5H15.8C10.3 7.5 6 11.8 6 17.3v7.4c0 5.5 4.3 9.8 9.8 9.8h14.7" stroke="currentColor" strokeWidth="1.7"/>
      <path d="M17 14.2h18.8M17 21h13.5M17 27.8h18.8" stroke="currentColor" strokeWidth="1.35"/>
      <path d="M30.5 7.5v27" stroke="currentColor" strokeWidth="1.1" opacity=".45"/>
    </svg>
    <span><strong>CIVLUMA</strong><small>INTELIGÊNCIA MUNICIPAL</small></span>
  </Link>;
}

function TerritoryVisual() {
  return <svg className="cl-territory-visual" viewBox="0 0 620 510" fill="none" role="img" aria-label="Ilustração conceitual de conexões territoriais e dados urbanos">
    <defs>
      <linearGradient id="cl-territory-fill" x1="120" y1="65" x2="480" y2="455" gradientUnits="userSpaceOnUse">
        <stop stopColor="#45647D" stopOpacity=".56"/><stop offset="1" stopColor="#10263B" stopOpacity=".08"/>
      </linearGradient>
      <linearGradient id="cl-road" x1="80" y1="410" x2="520" y2="110" gradientUnits="userSpaceOnUse">
        <stop stopColor="#AFC1CC" stopOpacity=".1"/><stop offset=".52" stopColor="#F1E9D7"/><stop offset="1" stopColor="#8EA9BA" stopOpacity=".25"/>
      </linearGradient>
      <filter id="cl-glow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <path d="M306 25 386 61 454 54 490 113 548 152 526 214 566 269 522 326 530 387 462 418 423 478 342 453 282 492 218 451 148 455 121 391 64 348 98 282 67 222 128 177 139 108 216 98 259 45Z" fill="url(#cl-territory-fill)" stroke="#A9BBC6" strokeOpacity=".65" strokeWidth="1.3"/>
    <g stroke="#A9BBC6" strokeOpacity=".22" strokeWidth="1">
      <path d="M110 190C205 142 270 177 349 117S473 106 540 165"/><path d="M78 238C184 181 265 225 337 165S468 151 551 212"/><path d="M76 288C172 227 260 275 343 211S470 202 555 261"/><path d="M84 337C179 278 270 326 352 260S470 249 539 310"/><path d="M117 387C203 331 282 370 370 310S467 304 507 360"/>
      <path d="M178 82C219 159 194 236 238 305S278 401 257 463"/><path d="M268 49C297 129 269 220 316 290S349 402 330 472"/><path d="M376 67C345 142 386 225 367 293S400 390 418 442"/><path d="M468 95C419 164 449 230 425 302S455 382 474 405"/>
    </g>
    <g stroke="url(#cl-road)" strokeWidth="3.2" strokeLinecap="round" filter="url(#cl-glow)">
      <path d="M104 378C180 342 200 293 274 286S357 327 403 267 457 181 528 150"/>
      <path d="M153 117C208 174 211 226 274 286S361 366 435 410"/>
    </g>
    <g stroke="#DDE7EA" strokeOpacity=".55" strokeWidth="1.2" fill="none">
      <path d="M102 378C180 342 200 293 274 286S357 327 403 267 457 181 528 150"/>
      <path d="M153 117C208 174 211 226 274 286S361 366 435 410"/>
    </g>
    <g fill="#F2EBDD" filter="url(#cl-glow)">
      <circle cx="104" cy="378" r="4"/><circle cx="274" cy="286" r="6"/><circle cx="403" cy="267" r="4.5"/><circle cx="528" cy="150" r="4"/><circle cx="435" cy="410" r="4"/><circle cx="153" cy="117" r="3.5"/>
    </g>
    <g stroke="#E7DCC6" strokeOpacity=".75" fill="#17354D">
      <circle cx="274" cy="286" r="22" strokeWidth="1.2"/><circle cx="274" cy="286" r="35" strokeOpacity=".25"/><circle cx="274" cy="286" r="49" strokeOpacity=".12"/>
    </g>
    <g fill="#D8E2E6" fontFamily="Arial,sans-serif" fontSize="9" letterSpacing="2">
      <text x="74" y="66">NORTE</text><text x="486" y="92">EIXO URBANO</text><text x="435" y="466">SUL</text>
    </g>
  </svg>;
}

function AnalyticsVisual() {
  return <svg className="cl-analytics-visual" viewBox="0 0 460 260" fill="none" role="img" aria-label="Ilustração de gráficos e análise de indicadores">
    <defs><linearGradient id="cl-chart-line" x1="55" y1="185" x2="398" y2="55" gradientUnits="userSpaceOnUse"><stop stopColor="#A6BBC9"/><stop offset="1" stopColor="#F0E8D8"/></linearGradient></defs>
    <g stroke="#8EA6B6" strokeOpacity=".2"><path d="M28 40H430M28 88H430M28 136H430M28 184H430M28 232H430"/><path d="M68 22V232M132 22V232M196 22V232M260 22V232M324 22V232M388 22V232"/></g>
    <g fill="#6E8BA0" fillOpacity=".28"><rect x="70" y="158" width="20" height="74" rx="3"/><rect x="111" y="137" width="20" height="95" rx="3"/><rect x="152" y="148" width="20" height="84" rx="3"/><rect x="193" y="109" width="20" height="123" rx="3"/><rect x="234" y="121" width="20" height="111" rx="3"/><rect x="275" y="83" width="20" height="149" rx="3"/><rect x="316" y="68" width="20" height="164" rx="3"/></g>
    <path d="M42 167C83 148 96 160 126 128S181 137 209 106 259 123 286 88 335 99 405 46" stroke="url(#cl-chart-line)" strokeWidth="3.5" strokeLinecap="round"/>
    <g fill="#F1E9D8" stroke="#10263B" strokeWidth="3"><circle cx="42" cy="167" r="5"/><circle cx="126" cy="128" r="5"/><circle cx="209" cy="106" r="5"/><circle cx="286" cy="88" r="5"/><circle cx="405" cy="46" r="5"/></g>
    <circle cx="372" cy="177" r="42" stroke="#9DB2C0" strokeOpacity=".35" strokeWidth="13"/><path d="M372 135a42 42 0 0 1 39 57" stroke="#E7DDC9" strokeWidth="13" strokeLinecap="round"/>
    <circle cx="372" cy="177" r="25" stroke="#9DB2C0" strokeOpacity=".18"/>
  </svg>;
}

function ResearchVisual() {
  return <svg className="cl-research-visual" viewBox="0 0 420 320" fill="none" role="img" aria-label="Ilustração de entrevista de pesquisa com tablet e moradores">
    <defs><linearGradient id="cl-person" x1="70" y1="50" x2="320" y2="290" gradientUnits="userSpaceOnUse"><stop stopColor="#DCE5E8"/><stop offset="1" stopColor="#54748C"/></linearGradient></defs>
    <path d="M32 258C89 227 147 224 205 246s115 31 184-4" stroke="#91A9B8" strokeOpacity=".3" strokeWidth="1.4"/>
    <path d="M30 276C91 245 147 244 204 265s117 29 185-5" stroke="#91A9B8" strokeOpacity=".2"/>
    <circle cx="102" cy="78" r="27" fill="url(#cl-person)"/><path d="M60 212c2-53 18-83 42-83s42 30 44 83" fill="#24465F" stroke="#AFC1CB" strokeWidth="1.5"/>
    <path d="M72 69c2-25 23-36 43-26 13 7 17 18 15 32-9-7-20-12-34-11-7 0-15 2-24 5Z" fill="#A9BAC5"/>
    <circle cx="307" cy="65" r="29" fill="url(#cl-person)"/><path d="M252 218c2-62 22-98 55-98s53 36 55 98" fill="#355A73" stroke="#AFC1CB" strokeWidth="1.5"/>
    <path d="M279 53c7-28 41-34 56-9 5 8 6 17 3 26-12-9-30-15-59-17Z" fill="#B9C8D0"/>
    <g transform="rotate(-7 211 194)"><rect x="145" y="126" width="136" height="132" rx="10" fill="#102A41" stroke="#C2D0D7" strokeWidth="2"/><rect x="192" y="117" width="43" height="13" rx="5" fill="#B7C5CC"/><path d="M167 163h10l5 5 9-12M201 163h55M167 195h10l5 5 9-12M201 195h55M167 227h10l5 5 9-12M201 227h40" stroke="#E6E8E3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>
    <path d="M105 124c19 12 29 24 39 41M286 127c-15 14-21 27-27 44" stroke="#AFC1CB" strokeWidth="2" strokeLinecap="round"/>
    <rect x="40" y="24" width="72" height="35" rx="17" fill="#F0EBDD"/><circle cx="63" cy="42" r="3" fill="#6B8799"/><circle cx="76" cy="42" r="3" fill="#6B8799"/><circle cx="89" cy="42" r="3" fill="#6B8799"/>
    <path d="M113 41h10l-9 9" stroke="#F0EBDD" strokeWidth="2" strokeLinecap="round"/>
  </svg>;
}

export default function PresentationHome() {
  const [mobile, setMobile] = useState(false);
  const [mode, setMode] = useState<CollectionMode>("presencial");
  const activeMode = mode === "presencial";
  return <main className="cl-site" id="top">
    <div className="cl-topline"><div className="cl-wrap"><span>PLATAFORMA DE PESQUISA E INTELIGÊNCIA MUNICIPAL</span><span><i className="cl-status-dot"/> PROJETO-PILOTO · SÃO BERNARDO DO CAMPO</span></div></div>
    <header className="cl-header"><div className="cl-wrap cl-header-inner">
      <Brand/>
      <nav className={mobile ? "cl-nav cl-nav-open" : "cl-nav"} aria-label="Navegação principal">
        <a href="#visao" onClick={()=>setMobile(false)}>Visão geral</a><a href="/estudos" onClick={()=>setMobile(false)}>Observatório</a><a href="#pesquisa" onClick={()=>setMobile(false)}>Pesquisa</a><a href="#metodo" onClick={()=>setMobile(false)}>Metodologia</a>
      </nav>
      <a className="cl-header-link" href="/painel">Acessar plataforma <ArrowUpRight size={15}/></a>
      <button className="cl-menu" aria-label={mobile ? "Fechar menu" : "Abrir menu"} aria-expanded={mobile} onClick={()=>setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</button>
    </div></header>

    <section className="cl-hero" id="visao"><div className="cl-wrap cl-hero-grid">
      <div className="cl-hero-copy">
        <div className="cl-kicker"><span/> PESQUISA · DADOS · TERRITÓRIO</div>
        <h1>Entender uma cidade<br/>exige <em>mais de um olhar.</em></h1>
        <p className="cl-hero-lead">A CIVLUMA conecta dados públicos, pesquisa presencial e participação digital para construir uma leitura mais completa da realidade municipal — com método, contexto e transparência.</p>
        <div className="cl-hero-actions"><a href="/estudos" className="cl-btn-primary">Explorar o observatório <ArrowUpRight size={16}/></a><a href="#metodo" className="cl-link-arrow">Conhecer o método <ArrowRight size={16}/></a></div>
        <div className="cl-hero-proof"><span><ShieldCheck size={15}/> Fontes identificadas</span><span><Activity size={15}/> Método documentado</span></div>
      </div>
      <div className="cl-hero-art">
        <div className="cl-visual-stage">
          <div className="cl-stage-top"><span>ATLAS CIVLUMA <i>/</i> SBC 001</span><span><b/> LEITURA TERRITORIAL</span></div>
          <div className="cl-stage-art"><TerritoryVisual/></div>
          <div className="cl-stage-caption"><span>CAMADAS DE INFORMAÇÃO</span><strong>São Bernardo do Campo <small>· SP</small></strong><span className="cl-caption-note">ILUSTRAÇÃO CONCEITUAL · NÃO É MAPA OFICIAL</span></div>
          <div className="cl-float-chip cl-chip-top"><MapPinned size={15}/><span>Território<br/><b>em camadas</b></span></div>
          <div className="cl-float-chip cl-chip-side"><Database size={15}/><span>Dados<br/><b>com origem</b></span></div>
          <div className="cl-stage-orbit cl-orbit-one"/><div className="cl-stage-orbit cl-orbit-two"/>
        </div>
      </div>
    </div></section>

    <section className="cl-proofbar"><div className="cl-wrap cl-proofbar-grid">
      <div><Database/><span><b>Dados públicos</b><small>Fontes e períodos identificados</small></span></div>
      <div><Users/><span><b>Escuta da população</b><small>Presencial e digital</small></span></div>
      <div><BarChart3/><span><b>Análise territorial</b><small>Contexto além da média</small></span></div>
      <div><ShieldCheck/><span><b>Transparência</b><small>Critérios e limites explícitos</small></span></div>
    </div></section>

    <section className="cl-observatory" id="observatorio"><div className="cl-wrap cl-observatory-grid">
      <div className="cl-observatory-copy">
        <span className="cl-section-no">01 <i>/</i> OBSERVATÓRIO MUNICIPAL</span>
        <h2>Uma cidade.<br/><em>Muitas camadas de realidade.</em></h2>
        <p>O observatório organiza indicadores oficiais, documentos e informações territoriais para que cada leitura tenha contexto. Um número só faz sentido quando sabemos de onde veio, quando foi medido e o que realmente representa.</p>
        <a href="/estudos" className="cl-text-link">Ver caderno técnico 001 <ArrowRight size={16}/></a>
        <div className="cl-population-card"><div><span>POPULAÇÃO RECENSEADA</span><strong>810.729</strong><small>São Bernardo do Campo · Censo 2022 · IBGE</small></div><div className="cl-population-icon"><Users size={25}/><span>BASE OFICIAL</span></div></div>
      </div>
      <div className="cl-analytics-card">
        <div className="cl-analytics-head"><span>PAINEL DE LEITURA</span><span><i/> VISUALIZAÇÃO CONCEITUAL</span></div>
        <AnalyticsVisual/>
        <div className="cl-analytics-legend"><span><b/> Séries e indicadores</span><span><b/> Comparação temporal</span><span><b/> Recortes territoriais</span></div>
        <p>Gráfico ilustrativo da linguagem visual da plataforma. Não representa uma série estatística publicada.</p>
      </div>
    </div></section>

    <section className="cl-pillars" id="plataforma"><div className="cl-wrap">
      <div className="cl-section-head"><div><span className="cl-section-no">02 <i>/</i> ESTRUTURA DA PLATAFORMA</span><h2>Quatro frentes.<br/><em>Uma visão integrada.</em></h2></div><p>Uma estrutura que conecta observação, pesquisa e análise sem confundir dado oficial, percepção de moradores e interpretação técnica.</p></div>
      <div className="cl-pillar-grid">{pillars.map(item=>{const Icon=item.icon;return <article className="cl-pillar" key={item.n}><div className="cl-pillar-top"><span>{item.n}</span><Icon size={23} strokeWidth={1.5}/></div><span className="cl-pillar-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><span className="cl-pillar-arrow"><ArrowUpRight size={16}/></span></article>})}</div>
    </div></section>

    <section className="cl-research" id="pesquisa"><div className="cl-wrap cl-research-grid">
      <div className="cl-research-visual-wrap"><div className="cl-research-visual-card"><div className="cl-research-card-top"><span>OPERAÇÃO DE PESQUISA</span><span>CAMPO + DIGITAL</span></div><ResearchVisual/><div className="cl-research-visual-foot"><span><i/> PARTICIPAÇÃO VOLUNTÁRIA</span><span>PROTOCOLO E SUPERVISÃO</span></div></div></div>
      <div className="cl-research-copy">
        <span className="cl-section-no">03 <i>/</i> ESCUTA DA POPULAÇÃO</span>
        <h2>Do território<br/><em>para quem vive nele.</em></h2>
        <p>Uma pesquisa sólida não depende de um único canal. O desenho combina abordagens adequadas ao público, ao tema e às condições de participação, mantendo o mesmo cuidado com a neutralidade das perguntas e a qualidade dos registros.</p>
        <div className="cl-mode-switch" role="group" aria-label="Selecionar modalidade de pesquisa">
          <button type="button" className={activeMode ? "active" : ""} aria-pressed={activeMode} onClick={()=>setMode("presencial")}><Users size={16}/> Presencial</button>
          <button type="button" className={!activeMode ? "active" : ""} aria-pressed={!activeMode} onClick={()=>setMode("digital")}><Globe2 size={16}/> Internet</button>
        </div>
        <div className="cl-mode-panel" key={mode}>
          {activeMode ? <><div className="cl-mode-icon"><MessageCircle size={21}/></div><div><h3>Entrevista presencial</h3><p>Equipe identificada, roteiro padronizado, registro de local e horário, supervisão de campo e conferência de consistência.</p><span>ABORDAGEM DIRETA · CONTROLE DE CAMPO</span></div></> : <><div className="cl-mode-icon"><Radio size={21}/></div><div><h3>Participação pela internet</h3><p>Questionário acessível por link, convite transparente, controle de duplicidade e monitoramento da qualidade das respostas.</p><span>ACESSO DIGITAL · VALIDAÇÃO DE RESPOSTAS</span></div></>}
        </div>
        <p className="cl-research-note"><ShieldCheck size={15}/> As duas modalidades seguem critérios documentados. A composição da amostra e os limites de representatividade serão informados em cada estudo.</p>
      </div>
    </div></section>

    <section className="cl-method" id="metodo"><div className="cl-wrap">
      <div className="cl-section-head"><div><span className="cl-section-no">04 <i>/</i> MÉTODO DE TRABALHO</span><h2>Da pergunta<br/><em>à evidência verificável.</em></h2></div><p>O processo é desenhado para que uma conclusão possa ser compreendida, revisada e questionada. Cada etapa deixa registro.</p></div>
      <div className="cl-method-layout">
        <div className="cl-method-steps">{steps.map(item=>{const Icon=item.icon;return <article key={item.n}><span className="cl-step-no">{item.n}</span><span className="cl-step-icon"><Icon size={20}/></span><div><h3>{item.title}</h3><p>{item.text}</p></div><ChevronRight size={17}/></article>})}</div>
        <div className="cl-method-aside"><div className="cl-method-aside-top"><Sparkles size={18}/><span>PADRÃO CIVLUMA</span></div><h3>Confiança não se declara.<br/><em>Se demonstra.</em></h3><div className="cl-standard-list"><span><Check size={15}/> Fonte e data de referência</span><span><Check size={15}/> Questionário e critérios publicados</span><span><Check size={15}/> Amostra e limitações explicadas</span><span><Check size={15}/> Separação entre fato e interpretação</span></div><div className="cl-method-seal"><ShieldCheck size={21}/><span>TRANSPARÊNCIA<br/><b>EM CADA ETAPA</b></span></div></div>
      </div>
    </div></section>

    <section className="cl-territory" id="territorio"><div className="cl-wrap cl-territory-grid">
      <div className="cl-territory-copy"><span className="cl-section-no">05 <i>/</i> MUNICÍPIO-PILOTO</span><h2>Começar local.<br/><em>Construir para escalar.</em></h2><p>São Bernardo do Campo é o primeiro território de aplicação da CIVLUMA. A metodologia será testada, documentada e aprimorada antes de ser adaptada a outras cidades.</p><div className="cl-territory-facts"><span><MapPinned size={17}/><b>3548708</b><small>Código IBGE</small></span><span><Globe2 size={17}/><b>São Paulo</b><small>Estado</small></span><span><Layers3 size={17}/><b>Município-piloto</b><small>Fase inicial</small></span></div></div>
      <div className="cl-map-shell"><div className="cl-map-top"><span>RECORTE TERRITORIAL <i>/</i> SBC</span><span>BASE CARTOGRÁFICA</span></div><iframe title="Mapa de São Bernardo do Campo" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=-46.75%2C-23.86%2C-46.38%2C-23.52&layer=mapnik&marker=-23.69%2C-46.565"/><div className="cl-map-bottom"><span>MAPA DE REFERÊNCIA · OPENSTREETMAP</span><a href="https://www.openstreetmap.org/#map=12/-23.69/-46.565" target="_blank" rel="noreferrer">Abrir mapa completo <ArrowUpRight size={13}/></a></div></div>
    </div></section>

    <section className="cl-integrity"><div className="cl-wrap cl-integrity-grid">
      <div><span className="cl-section-no">06 <i>/</i> COMPROMISSO PÚBLICO</span><h2>Pesquisa séria<br/><em>não escolhe o resultado.</em></h2><p>A CIVLUMA foi concebida para medir, compreender e explicar a realidade municipal com independência metodológica. Nenhuma conclusão deve ser definida antes da coleta e da análise dos dados.</p></div>
      <div className="cl-integrity-cards"><article><ShieldCheck/><h3>Neutralidade</h3><p>Perguntas equilibradas e critérios iguais para avaliações positivas, negativas ou intermediárias.</p></article><article><Database/><h3>Rastreabilidade</h3><p>Origem, período, método e limitações associados a cada informação publicada.</p></article><article><Users/><h3>Privacidade</h3><p>Coleta responsável, finalidade clara e proteção das informações dos participantes.</p></article></div>
    </div></section>

    <section className="cl-close"><div className="cl-wrap cl-close-inner"><span className="cl-section-no">CIVLUMA <i>/</i> INTELIGÊNCIA MUNICIPAL</span><h2>Mais contexto.<br/><em>Melhores perguntas.</em></h2><p>Conheça o primeiro caderno técnico e acompanhe a construção do observatório municipal.</p><div className="cl-close-actions"><a href="/estudos" className="cl-btn-primary">Acessar o observatório <ArrowUpRight size={16}/></a><a href="/painel" className="cl-btn-outline">Acessar plataforma <ArrowRight size={15}/></a></div></div></section>

    <footer className="cl-footer"><div className="cl-wrap"><div className="cl-footer-main"><Brand/><p>Pesquisa, dados e inteligência territorial.<br/>São Bernardo do Campo · São Paulo · Brasil</p></div><div className="cl-footer-bottom"><span>© 2026 CIVLUMA</span><span>APRESENTAÇÃO INSTITUCIONAL</span><span>PROJETO EM DESENVOLVIMENTO</span><a href="#top">VOLTAR AO INÍCIO ↑</a></div></div></footer>
  </main>;
}

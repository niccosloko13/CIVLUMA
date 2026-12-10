"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Building2, ChartNoAxesCombined, ClipboardList, Compass, FileText, GraduationCap, Home, MapPinned, ShieldCheck, Users } from "lucide-react";
import "./estudos.css";

const population = [
  { year: "2000", value: 703177, label: "703.177" },
  { year: "2010", value: 765463, label: "765.463" },
  { year: "2022", value: 810729, label: "810.729" },
];

const ageGroups = [
  { label: "0 a 14 anos", value: 17.2 },
  { label: "15 a 29 anos", value: 20.5 },
  { label: "30 a 59 anos", value: 45.2 },
  { label: "60 anos ou mais", value: 17.1 },
];

const economicActivities = [
  { label: "Serviços", value: 8417, percent: 50.6 },
  { label: "Comércio", value: 5987, percent: 36.0 },
  { label: "Indústria", value: 1450, percent: 8.7 },
  { label: "Construção", value: 751, percent: 4.5 },
  { label: "Agropecuária", value: 19, percent: 0.1 },
];

function Metric({ value, label, note }: { value: string; label: string; note: string }) {
  return <div className="ce-metric"><strong>{value}</strong><span>{label}</span><small>{note}</small></div>;
}

function Bar({ label, value, display, max = 100 }: { label: string; value: number; display: string; max?: number }) {
  return <div className="ce-bar-row">
    <div className="ce-bar-label"><span>{label}</span><strong>{display}</strong></div>
    <div className="ce-bar-track"><span style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} /></div>
  </div>;
}

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="ce-source" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={13}/></a>;
}

export default function EstudosPage() {
  return <main className="ce-site">
    <div className="ce-topline"><div className="ce-wrap"><span>CENTRO DE ESTUDOS E INTELIGÊNCIA</span><span>SÃO BERNARDO DO CAMPO <i>/</i> SP</span></div></div>
    <header className="ce-header"><div className="ce-wrap ce-header-inner">
      <Link href="/" className="ce-brand" aria-label="CIVLUMA início">
        <span className="ce-brand-mark">C</span>
        <span><strong>CIVLUMA</strong><small>INTELIGÊNCIA MUNICIPAL</small></span>
      </Link>
      <nav><Link href="/">Institucional</Link><a className="ce-active" href="#estudos">Estudos</a><a href="#metodo">Metodologia</a></nav>
      <Link className="ce-header-cta" href="/#projeto">Conheça a CIVLUMA <ArrowUpRight size={14}/></Link>
    </div></header>

    <section className="ce-hero">
      <div className="ce-wrap ce-hero-grid">
        <div className="ce-hero-copy">
          <div className="ce-eyebrow"><span/> PUBLICAÇÕES <i>/</i> SÉRIE MUNICÍPIOS 001</div>
          <h1>Entender a cidade<br/><em>é o primeiro passo<br/>para transformá-la.</em></h1>
          <p>Uma coleção de leituras territoriais sobre população, infraestrutura, educação e economia de São Bernardo do Campo. Evidências públicas, interpretação independente e método transparente.</p>
          <div className="ce-hero-meta"><span><BookOpen size={15}/> CADERNO DE ESTUDOS</span><span><MapPinned size={15}/> MUNICÍPIO-PILOTO</span></div>
        </div>
        <div className="ce-hero-panel">
          <div className="ce-panel-top"><span>PAINEL DE REFERÊNCIA</span><span>BASE 2022</span></div>
          <div className="ce-panel-number">810.729</div>
          <div className="ce-panel-label">habitantes no Censo Demográfico</div>
          <div className="ce-panel-rule"/>
          <div className="ce-panel-foot"><span>IBGE · CENSO 2022</span><span>CÓDIGO 3548708</span></div>
          <div className="ce-panel-coord">23° 41′ S<br/>46° 33′ W</div>
          <div className="ce-panel-watermark">001</div>
        </div>
      </div>
    </section>

    <section className="ce-disclaimer"><div className="ce-wrap ce-disclaimer-inner"><ShieldCheck size={17}/><p><strong>Transparência metodológica</strong> — esta primeira coleção utiliza bases públicas oficiais e cálculos derivados identificados. Não representa entrevistas de campo realizadas pela CIVLUMA. Pesquisas de opinião serão publicadas somente após coleta, validação e documentação.</p></div></section>

    <section className="ce-overview" id="estudos"><div className="ce-wrap">
      <div className="ce-section-heading"><div><span className="ce-section-no">01 <i>/</i> VISÃO GERAL</span><h2>Uma cidade em<br/><em>números e relações.</em></h2></div><p>Indicadores não contam toda a história. Eles ajudam a formular perguntas melhores, localizar diferenças e orientar investigações mais profundas.</p></div>
      <div className="ce-metrics">
        <Metric value="810.729" label="habitantes" note="Censo Demográfico 2022"/>
        <Metric value="300.683" label="domicílios ocupados" note="Censo Demográfico 2022"/>
        <Metric value="97,6%" label="alfabetização" note="População com 15 anos ou mais · 2022"/>
        <Metric value="93,9%" label="domicílios com esgotamento" note="Rede geral · Censo 2022"/>
      </div>
      <div className="ce-collection-head"><span className="ce-section-no">02 <i>/</i> CADERNOS DE PESQUISA</span><span>QUATRO LEITURAS TEMÁTICAS</span></div>
      <div className="ce-study-grid">
        <a href="#populacao" className="ce-study-card"><div className="ce-study-card-top"><span>ESTUDO 001</span><Users size={20}/></div><h3>População e<br/>transformação domiciliar</h3><p>Como a cidade cresceu e como mudou a composição dos domicílios.</p><div className="ce-card-bottom"><span>DEMOGRAFIA · CENSO</span><ArrowUpRight size={16}/></div></a>
        <a href="#infraestrutura" className="ce-study-card"><div className="ce-study-card-top"><span>ESTUDO 002</span><Home size={20}/></div><h3>Infraestrutura e<br/>serviços essenciais</h3><p>Uma leitura sobre água, esgotamento sanitário e coleta de resíduos.</p><div className="ce-card-bottom"><span>INFRAESTRUTURA · TERRITÓRIO</span><ArrowUpRight size={16}/></div></a>
        <a href="#perfil" className="ce-study-card"><div className="ce-study-card-top"><span>ESTUDO 003</span><GraduationCap size={20}/></div><h3>Perfil etário e<br/>alfabetização</h3><p>Estrutura da população, ciclos de vida e um indicador de educação.</p><div className="ce-card-bottom"><span>PERFIL SOCIAL · EDUCAÇÃO</span><ArrowUpRight size={16}/></div></a>
        <a href="#economia" className="ce-study-card"><div className="ce-study-card-top"><span>ESTUDO 004</span><Building2 size={20}/></div><h3>Economia e<br/>estrutura produtiva</h3><p>Emprego formal e distribuição dos estabelecimentos por atividade.</p><div className="ce-card-bottom"><span>ECONOMIA · TRABALHO</span><ArrowUpRight size={16}/></div></a>
      </div>
    </div></section>

    <section className="ce-report ce-report-light" id="populacao"><div className="ce-wrap ce-report-grid">
      <div className="ce-report-copy"><span className="ce-section-no">ESTUDO 001 <i>/</i> DEMOGRAFIA</span><h2>Uma cidade que<br/><em>continua crescendo.</em></h2><p>São Bernardo do Campo passou de 703 mil habitantes em 2000 para 810 mil em 2022. O avanço populacional veio acompanhado por uma expansão proporcionalmente maior do número de domicílios ocupados.</p><div className="ce-insight"><span>LEITURA CIVLUMA</span><strong>Mais domicílios, menos moradores por unidade.</strong><p>Entre 2010 e 2022, os domicílios ocupados cresceram cerca de 25,7%, enquanto a média de moradores por domicílio caiu de 3,2 para 2,7.</p></div><Source href="https://www.saobernardo.sp.gov.br/documents/10181/1891398/CENTRO_PERFIL_SOCIOECONOMICO_2024.pdf/4a330402-1c74-4cca-73e1-3f9a0796ef87">Perfil Socioeconômico — Bairro Centro, 2024 · Prefeitura / IBGE</Source></div>
      <div className="ce-chart-card"><div className="ce-chart-title"><div><span>POPULAÇÃO RESIDENTE</span><strong>Evolução censitária</strong></div><span className="ce-chart-unit">HABITANTES</span></div>
        <div className="ce-pop-chart">{population.map((item)=><div className="ce-pop-col" key={item.year}><strong>{item.label}</strong><div className="ce-pop-bar" style={{height:`${(item.value/850000)*190}px`}}/><span>{item.year}</span></div>)}</div>
        <div className="ce-chart-foot"><span>Fonte: IBGE · Censos 2000, 2010 e 2022</span><span>+15,3% <small>2000–2022</small></span></div>
        <div className="ce-chart-secondary"><div><strong>239.174</strong><span>Domicílios em 2010</span></div><ArrowUpRight size={15}/><div><strong>300.683</strong><span>Domicílios ocupados em 2022</span></div></div>
      </div>
    </div></section>

    <section className="ce-report ce-report-muted" id="infraestrutura"><div className="ce-wrap ce-report-grid ce-reverse">
      <div className="ce-report-copy"><span className="ce-section-no">ESTUDO 002 <i>/</i> INFRAESTRUTURA</span><h2>O acesso não é<br/><em>uma média abstrata.</em></h2><p>Os dados municipais indicam ampla cobertura de serviços básicos, mas mostram que os indicadores não avançam todos no mesmo ritmo. O esgotamento sanitário aparece abaixo dos percentuais de água e coleta de resíduos.</p><div className="ce-insight"><span>LEITURA CIVLUMA</span><strong>O saneamento merece atenção territorial.</strong><p>A diferença entre o atendimento por rede geral de água e por rede geral de esgoto é de 4,9 pontos percentuais no município. O indicador municipal não revela, sozinho, onde estão as áreas com maior carência.</p></div><Source href="https://www.saobernardo.sp.gov.br/documents/10181/1891398/CENTRO_PERFIL_SOCIOECONOMICO_2024.pdf/4a330402-1c74-4cca-73e1-3f9a0796ef87">Perfil Socioeconômico — Bairro Centro, 2024 · Tabela 12</Source></div>
      <div className="ce-chart-card"><div className="ce-chart-title"><div><span>DOMICÍLIOS ATENDIDOS</span><strong>Serviços básicos · 2022</strong></div><span className="ce-chart-unit">MUNICÍPIO</span></div>
        <div className="ce-bars"><Bar label="Rede geral de água" value={98.8} display="98,8%"/><Bar label="Coleta de lixo" value={99.8} display="99,8%"/><Bar label="Rede geral de esgoto" value={93.9} display="93,9%"/></div>
        <div className="ce-compare"><span>RECORTE DE COMPARAÇÃO · BAIRRO CENTRO</span><div><span>Água</span><strong>98,6%</strong><span>Esgoto</span><strong>99,7%</strong><span>Coleta</span><strong>99,8%</strong></div><small>Os percentuais do Centro são apresentados como recorte territorial, não como estimativa para todos os bairros.</small></div>
        <div className="ce-chart-foot"><span>Fonte: IBGE · Censo 2022</span><span>3 INDICADORES</span></div>
      </div>
    </div></section>

    <section className="ce-report ce-report-light" id="perfil"><div className="ce-wrap ce-report-grid">
      <div className="ce-report-copy"><span className="ce-section-no">ESTUDO 003 <i>/</i> PERFIL SOCIAL</span><h2>Uma cidade feita<br/><em>de diferentes gerações.</em></h2><p>A população de São Bernardo está distribuída por diferentes ciclos de vida. A faixa de 30 a 59 anos concentra 45,2% dos moradores, enquanto pessoas com 60 anos ou mais representam 17,1%.</p><div className="ce-insight"><span>LEITURA CIVLUMA</span><strong>Políticas públicas precisam conversar com ciclos de vida distintos.</strong><p>Os dados sugerem a importância de observar, em escala territorial, a distribuição de equipamentos de educação, saúde, assistência, esporte e mobilidade para diferentes faixas etárias.</p></div><Source href="https://www.saobernardo.sp.gov.br/documents/10181/1891398/CENTRO_PERFIL_SOCIOECONOMICO_2024.pdf/4a330402-1c74-4cca-73e1-3f9a0796ef87">Perfil Socioeconômico — Bairro Centro, 2024 · Tabela 6 e 7</Source></div>
      <div className="ce-chart-card"><div className="ce-chart-title"><div><span>COMPOSIÇÃO ETÁRIA</span><strong>População por grupo de idade</strong></div><span className="ce-chart-unit">CENSO 2022</span></div>
        <div className="ce-bars">{ageGroups.map((item)=><Bar key={item.label} label={item.label} value={item.value} display={item.value.toFixed(1).replace(".",",")+"%"} max={50}/>)}</div>
        <div className="ce-literacy"><div><span>TAXA DE ALFABETIZAÇÃO</span><strong>97,6%</strong><small>População de 15 anos ou mais · 2022</small></div><GraduationCap size={28}/></div>
        <div className="ce-chart-foot"><span>Fonte: IBGE · Censo 2022</span><span>SÃO BERNARDO</span></div>
      </div>
    </div></section>

    <section className="ce-report ce-report-muted" id="economia"><div className="ce-wrap ce-report-grid ce-reverse">
      <div className="ce-report-copy"><span className="ce-section-no">ESTUDO 004 <i>/</i> ECONOMIA</span><h2>Uma economia<br/><em>de múltiplas atividades.</em></h2><p>O painel estatístico municipal registra 282.643 empregos formais em 2022. No mesmo ano, os estabelecimentos cadastrados se concentravam principalmente em serviços e comércio.</p><div className="ce-insight"><span>LEITURA CIVLUMA</span><strong>Serviços e comércio formam a maior parte da estrutura cadastrada.</strong><p>Esses números ajudam a dimensionar a composição econômica, mas não substituem uma análise de renda, informalidade, deslocamentos pendulares ou qualidade dos vínculos de trabalho.</p></div><Source href="https://www.saobernardo.sp.gov.br/documents/10181/971053/PAINEL%2BESTATISTICO%2BSBC%2B2024_ANO%2BBASE%2B2023.pdf/9b264c80-772f-9d44-5abf-b8e43855839d">Painel Estatístico SBC 2024 · ano-base 2023</Source></div>
      <div className="ce-chart-card"><div className="ce-chart-title"><div><span>ESTABELECIMENTOS POR ATIVIDADE</span><strong>Estrutura produtiva cadastrada</strong></div><span className="ce-chart-unit">2022</span></div>
        <div className="ce-economic-total"><strong>16.624</strong><span>estabelecimentos formais cadastrados</span></div>
        <div className="ce-bars">{economicActivities.map((item)=><Bar key={item.label} label={item.label} value={item.value} display={item.value.toLocaleString("pt-BR")+" · "+item.percent.toFixed(1).replace(".",",")+"%"} max={8417}/>)}</div>
        <div className="ce-job-callout"><div><strong>282.643</strong><span>empregos formais · 2022</span></div><span>48,2 empregos por 100 pessoas de 14 a 64 anos</span></div>
        <div className="ce-chart-foot"><span>Fonte: Prefeitura / MTE · Painel Estatístico</span><span>BASE 2022</span></div>
      </div>
    </div></section>

    <section className="ce-method" id="metodo"><div className="ce-wrap ce-method-grid">
      <div><span className="ce-section-no">03 <i>/</i> PRÓXIMA ETAPA</span><h2>Da informação pública<br/><em>à escuta da população.</em></h2><p>Indicadores mostram estruturas e tendências. Para compreender prioridades, experiências e percepções, a CIVLUMA propõe uma operação própria de pesquisa de campo, presencial e digital.</p></div>
      <div className="ce-method-card"><div className="ce-method-card-head"><ClipboardList size={20}/><span>PROJETO DE PESQUISA · EM PREPARAÇÃO</span></div><h3>Pulso Urbano SBC</h3><p>Um estudo de percepção sobre a experiência cotidiana de viver na cidade.</p><div className="ce-question"><span>01</span><p>Quais temas mais afetam a qualidade de vida no bairro onde você mora?</p></div><div className="ce-question"><span>02</span><p>Como você avalia o acesso a saúde, educação, transporte e zeladoria?</p></div><div className="ce-question"><span>03</span><p>Qual melhoria deveria receber prioridade nos próximos anos?</p></div><div className="ce-method-note"><ShieldCheck size={16}/> Nenhuma resposta ou percentual será divulgado antes da coleta real, validação da amostra e análise técnica.</div></div>
    </div></section>

    <section className="ce-next"><div className="ce-wrap ce-next-inner"><span className="ce-section-no">CIVLUMA <i>/</i> CONHECIMENTO APLICADO</span><h2>Dados para compreender.<br/><em>Método para avançar.</em></h2><p>Esta coleção é o ponto de partida. A próxima etapa é ampliar a leitura territorial e desenvolver pesquisas próprias com participação da população.</p><Link href="/#projeto" className="ce-next-button">Conheça o projeto institucional <ArrowUpRight size={15}/></Link></div></section>

    <footer className="ce-footer"><div className="ce-wrap"><div className="ce-footer-main"><Link href="/" className="ce-brand"><span className="ce-brand-mark">C</span><span><strong>CIVLUMA</strong><small>INTELIGÊNCIA MUNICIPAL</small></span></Link><p>Pesquisa, dados e inteligência territorial.<br/>São Bernardo do Campo · São Paulo · Brasil</p></div><div className="ce-footer-bottom"><span>© 2026 CIVLUMA</span><span>ESTUDOS E PUBLICAÇÕES · SÉRIE 001</span><span>FONTES E METODOLOGIA IDENTIFICADAS</span></div></div></footer>
  </main>;
}

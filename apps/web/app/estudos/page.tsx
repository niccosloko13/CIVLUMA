import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowUpRight, BookOpen, Building2, BusFront, ChartNoAxesCombined,
  ClipboardList, GraduationCap, HeartPulse, Home, Landmark, MapPinned,
  ShieldCheck, Users, Wallet
} from "lucide-react";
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

const services = [
  { name: "São Bernardo (município)", water: "98,8%", sewer: "93,9%", waste: "99,8%", type: "Referência municipal" },
  { name: "Rudge Ramos", water: "100,0%", sewer: "99,9%", waste: "99,7%", type: "Perfil de bairro" },
  { name: "Dos Finco", water: "98,7%", sewer: "69,4%", waste: "99,7%", type: "Perfil de bairro" },
  { name: "Batistini", water: "98,7%", sewer: "62,2%", waste: "99,8%", type: "Perfil de bairro" },
  { name: "Balneária", water: "90,1%", sewer: "36,2%", waste: "100,0%", type: "Perfil de bairro" },
];

const sources = [
  { name: "IBGE — Cidades e Estados", description: "População, estimativa, área, densidade, escolarização, PIB per capita e indicadores fiscais.", href: "https://www.ibge.gov.br/cidades-e-estados/sp/sao-bernardo-do-campo.html", tag: "BASE OFICIAL" },
  { name: "Prefeitura — Perfil Socioeconômico Centro 2025", description: "Demografia, faixas etárias, alfabetização, domicílios e serviços básicos; tabelas com comparação municipal.", href: "https://www.saobernardo.sp.gov.br/documents/10181/1891398/09_CENTRO_PERFIL_SOCIOECONOMICO_2025.pdf/a66c22cb-f98a-0f71-eb9a-6a63dabe101a?version=1.0", tag: "DADOS CENSITÁRIOS" },
  { name: "Prefeitura — Painel Estatístico 2024", description: "Séries municipais de demografia, estabelecimentos e mercado formal de trabalho.", href: "https://www.saobernardo.sp.gov.br/documents/10181/971053/PAINEL%2BESTATISTICO%2BSBC%2B2024_ANO%2BBASE%2B2023.pdf/9b264c80-772f-9d44-5abf-b8e43855839d", tag: "SÉRIE MUNICIPAL" },
  { name: "Prefeitura — Perfil Socioeconômico Batistini 2024", description: "Recorte territorial de saneamento e indicadores sociais do bairro.", href: "https://www.saobernardo.sp.gov.br/documents/10181/1891398/BATISTINI_PERFIL_SOCIOECONOMICO_2024.pdf/613c4af5-9991-0c4e-3048-0627e9ceb31e", tag: "BAIRRO" },
  { name: "Prefeitura — Perfil Socioeconômico Balneária 2025", description: "Recorte territorial de água, esgotamento sanitário e coleta de resíduos.", href: "https://www.saobernardo.sp.gov.br/documents/10181/1891398/06_BALNEARIA_PERFIL_SOCIOECONOMICO_2025.pdf/f510e78e-ef83-71dd-6b89-4a1b9b3ef950", tag: "BAIRRO" },
  { name: "Prefeitura — Perfil Socioeconômico Dos Finco 2024", description: "Recorte territorial de saneamento e vulnerabilidade social.", href: "https://www.saobernardo.sp.gov.br/documents/10181/1891398/DOS_FINCO_PERFIL_SOCIOECONOMICO_2024.pdf/0b045817-6d87-c1ed-eb68-a7961c34fd40", tag: "BAIRRO" },
  { name: "Prefeitura — Perfil Socioeconômico Rudge Ramos 2024", description: "Recorte territorial de saneamento e indicadores sociais.", href: "https://www.saobernardo.sp.gov.br/documents/10181/1891398/RUDGE_RAMOS_PERFIL_SOCIOECONOMICO_2024.pdf/f7d64abb-56ad-e627-66e2-fff16522ae09", tag: "BAIRRO" },
  { name: "TSE — Pesquisas eleitorais", description: "Regras, registro e consulta pública de pesquisas eleitorais.", href: "https://www.tse.jus.br/eleicoes/pesquisas-eleitorais/pesquisas-eleitorais", tag: "REGRA ELEITORAL" },
  { name: "ANPD — Guia de proteção de dados", description: "Princípios de proteção de dados pessoais e cuidados adicionais com dados sensíveis, incluindo opinião política.", href: "https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_lgpd_final.pdf", tag: "PRIVACIDADE" },
];

function Metric({ value, label, note }: { value: string; label: string; note: string }) {
  return <div className="ce-metric"><strong>{value}</strong><span>{label}</span><small>{note}</small></div>;
}
function Bar({ label, value, display, max = 100 }: { label: string; value: number; display: string; max?: number }) {
  return <div className="ce-bar-row"><div className="ce-bar-label"><span>{label}</span><strong>{display}</strong></div><div className="ce-bar-track"><span style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} /></div></div>;
}
function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a className="ce-source" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={13}/></a>;
}

export default function EstudosPage() {
  return <main id="top" className="ce-site">
    <a className="ce-skip-link" href="#estudos">Pular para o conteúdo principal</a>
    <div className="ce-topline"><div className="ce-wrap"><span>CENTRO DE ESTUDOS E INTELIGÊNCIA</span><span>SÃO BERNARDO DO CAMPO <i>/</i> SP</span></div></div>
    <header className="ce-header"><div className="ce-wrap ce-header-inner">
      <Link href="/" className="ce-brand" aria-label="CIVLUMA início"><span className="ce-brand-mark">C</span><span><strong>CIVLUMA</strong><small>INTELIGÊNCIA MUNICIPAL</small></span></Link>
      <nav><Link href="/">Institucional</Link><a className="ce-active" href="#estudos">Estudos</a><a href="#metodo">Método</a><a href="#fontes">Fontes</a></nav>
      <Link className="ce-header-cta" href="/#projeto">Conheça a CIVLUMA <ArrowUpRight size={14}/></Link>
    </div></header>

    <nav className="ce-reading-nav" aria-label="Navegação do caderno técnico">
      <div className="ce-wrap ce-reading-nav-inner">
        <span className="ce-reading-label">NESTE CADERNO</span>
        <a href="#estudos"><b>01</b> Retrato</a>
        <a href="#populacao"><b>02</b> Demografia</a>
        <a href="#territorio"><b>03</b> Território</a>
        <a href="#economia"><b>04</b> Economia</a>
        <a href="#gestao"><b>05</b> Gestão</a>
        <a href="#metodo"><b>06</b> Pesquisa</a>
        <a href="#metodologia"><b>07</b> Método</a>
        <a href="#eleitoral"><b>08</b> Eleições</a>
        <a href="#fontes"><b>09</b> Fontes</a>
      </div>
    </nav>

    <section className="ce-hero ce-hero-expanded"><div className="ce-wrap ce-hero-grid">
      <div className="ce-hero-copy">
        <div className="ce-eyebrow"><span/> OBSERVATÓRIO MUNICIPAL <i>/</i> CADERNO 001</div>
        <h1>Uma cidade não se<br/>avalia por impressão.<br/><em>Se compreende por evidência.</em></h1>
        <p>O primeiro retrato técnico de São Bernardo do Campo reúne estatísticas oficiais, recortes territoriais e uma agenda de pesquisas próprias. Cada indicador informa sua fonte, seu ano de referência e o que pode — ou não — ser concluído a partir dele.</p>
        <div className="ce-hero-meta"><span><BookOpen size={15}/> CADERNO TÉCNICO 001</span><span><MapPinned size={15}/> SÃO BERNARDO DO CAMPO</span></div>
      </div>
      <div className="ce-hero-panel">
        <div className="ce-panel-top"><span>POPULAÇÃO RESIDENTE</span><span>CENSO 2022</span></div>
        <div className="ce-panel-number">810.729</div>
        <div className="ce-panel-label">pessoas recenseadas pelo IBGE</div>
        <div className="ce-panel-rule"/>
        <div className="ce-panel-foot"><span>CÓDIGO IBGE 3548708</span><span>FONTE PRIMÁRIA</span></div>
        <div className="ce-panel-coord">23° 41′ S<br/>46° 33′ W</div><div className="ce-panel-watermark">001</div>
      </div>
    </div></section>

    <section className="ce-disclaimer"><div className="ce-wrap ce-disclaimer-inner"><ShieldCheck size={18}/><p><strong>Compromisso com a evidência.</strong> Este caderno não contém resultados de entrevistas da CIVLUMA. Os números apresentados vêm de fontes públicas identificadas. Pesquisas de opinião e avaliações da administração só serão publicadas após coleta real, validação, análise e divulgação do respectivo método.</p></div></section>

    <section className="ce-overview" id="estudos"><div className="ce-wrap">
      <div className="ce-section-heading"><div><span className="ce-section-no">01 <i>/</i> RETRATO MUNICIPAL</span><h2>O território<br/><em>em indicadores.</em></h2></div><p>Uma fotografia estatística com anos de referência distintos. Não misturamos estimativas com resultados censitários nem tratamos indicadores diferentes como se medissem a mesma coisa.</p></div>
      <div className="ce-metrics ce-metrics-six">
        <Metric value="810.729" label="habitantes" note="Censo IBGE · 2022"/>
        <Metric value="842.558" label="população estimada" note="IBGE · referência 2026"/>
        <Metric value="300.683" label="domicílios ocupados" note="Censo IBGE · 2022"/>
        <Metric value="2,69" label="moradores por domicílio" note="Censo IBGE · 2022"/>
        <Metric value="1.979,65" label="hab./km²" note="Densidade · 2022"/>
        <Metric value="98,25%" label="escolarização de 6 a 14 anos" note="IBGE · 2022"/>
      </div>
      <div className="ce-data-note"><span>COMO LER</span> O Censo 2022 é uma contagem realizada em campo. A estimativa populacional é uma projeção oficial para outro ano de referência. Os dois valores não são uma série de contagem direta.</div>
    </div></section>

    <section className="ce-report ce-report-light" id="populacao"><div className="ce-wrap ce-report-grid">
      <div className="ce-report-copy"><span className="ce-section-no">02 <i>/</i> DEMOGRAFIA</span><h2>O crescimento<br/><em>e a mudança dos lares.</em></h2>
        <p>Entre os Censos de 2000 e 2022, a população passou de 703.177 para 810.729 pessoas. No mesmo período, a estrutura dos domicílios também mudou: em 2022, a média municipal era de 2,69 moradores por domicílio ocupado.</p>
        <div className="ce-insight"><span>LEITURA DOS DADOS</span><strong>O município cresceu e os domicílios ficaram menores.</strong><p>Os dados municipais registram 300.683 domicílios ocupados em 2022, com média de 2,69 moradores. A comparação com 2010 deve considerar a nota do IBGE sobre a definição de domicílio utilizada em cada Censo.</p></div>
        <Source href="https://www.saobernardo.sp.gov.br/documents/10181/971053/PAINEL%2BESTATISTICO%2BSBC%2B2024_ANO%2BBASE%2B2023.pdf/9b264c80-772f-9d44-5abf-b8e43855839d">Painel Estatístico SBC · Tabela 2.5</Source>
      </div>
      <div className="ce-chart-card"><div className="ce-chart-title"><div><span>POPULAÇÃO RESIDENTE</span><strong>Evolução censitária</strong></div><span className="ce-chart-unit">HABITANTES</span></div>
        <div className="ce-pop-chart">{population.map(item=><div className="ce-pop-col" key={item.year}><strong>{item.label}</strong><div className="ce-pop-bar" style={{height:`${(item.value/850000)*190}px`}}/><span>{item.year}</span></div>)}</div>
        <div className="ce-chart-foot"><span>Fonte: IBGE · Censos Demográficos</span><span>2000–2022</span></div>
        <div className="ce-age-title"><span>ESTRUTURA ETÁRIA · CENSO 2022</span><small>Participação na população</small></div>
        <div className="ce-bars">{ageGroups.map(item=><Bar key={item.label} label={item.label} value={item.value} display={item.value.toFixed(1).replace(".",",")+"%"} max={50}/>)}</div>
        <div className="ce-chart-foot"><span>Fonte: Prefeitura / IBGE · Perfil Centro 2024</span><span>100%</span></div>
      </div>
    </div></section>

    <section className="ce-report ce-report-muted" id="territorio"><div className="ce-wrap">
      <div className="ce-section-heading"><div><span className="ce-section-no">03 <i>/</i> DESIGUALDADE TERRITORIAL</span><h2>A média municipal<br/><em>não mostra cada bairro.</em></h2></div><p>Os perfis socioeconômicos publicados pela Prefeitura permitem observar diferenças entre territórios. A tabela abaixo compara indicadores domiciliares do Censo 2022 em recortes selecionados.</p></div>
      <div className="ce-table-shell"><table className="ce-data-table"><thead><tr><th>Território</th><th>Rede de água</th><th>Rede de esgoto</th><th>Coleta de lixo</th><th>Referência</th></tr></thead><tbody>{services.map(row=><tr key={row.name}><th>{row.name}</th><td>{row.water}</td><td className={row.sewer==="36,2%"||row.sewer==="62,2%"||row.sewer==="69,4%"?"ce-cell-attention":""}>{row.sewer}</td><td>{row.waste}</td><td><span className="ce-table-tag">{row.type}</span></td></tr>)}</tbody></table></div>
      <div className="ce-data-note"><span>NOTA DE LEITURA</span> São recortes publicados em perfis municipais, escolhidos para demonstrar variação territorial — não são um ranking completo de bairros. Os indicadores representam domicílios atendidos em 2022 e não descrevem, sozinhos, a qualidade, continuidade ou satisfação com o serviço.</div>
      <div className="ce-territory-insight"><div><span>O QUE OS DADOS MOSTRAM</span><strong>O acesso à rede de esgoto varia bastante entre os recortes analisados.</strong></div><p>Isso não autoriza concluir a causa da diferença. O próximo passo é cruzar setores censitários, redes de atendimento, investimentos e vistorias de campo, com data e fonte para cada camada.</p></div>
    </div></section>

    <section className="ce-report ce-report-light" id="economia"><div className="ce-wrap ce-report-grid">
      <div className="ce-report-copy"><span className="ce-section-no">04 <i>/</i> ECONOMIA E TRABALHO</span><h2>Emprego formal<br/><em>em movimento.</em></h2>
        <p>O Painel Estatístico municipal registra, para 2023, estoque de 275.319 vínculos formais e saldo anual positivo de 4.945 empregos sob regime CLT. A variação relativa informada foi de 1,83%.</p>
        <div className="ce-insight"><span>CAUTELA METODOLÓGICA</span><strong>Saldo de vagas não é taxa de desemprego.</strong><p>O Novo CAGED acompanha admissões e desligamentos de vínculos formais. Não mede diretamente informalidade, subocupação, desemprego total ou qualidade do trabalho.</p></div>
        <Source href="https://www.saobernardo.sp.gov.br/documents/10181/971053/PAINEL%2BESTATISTICO%2BSBC%2B2024_ANO%2BBASE%2B2023.pdf/9b264c80-772f-9d44-5abf-b8e43855839d">Painel Estatístico SBC · Tabela 3.13</Source>
      </div>
      <div className="ce-chart-card"><div className="ce-chart-title"><div><span>MERCADO FORMAL</span><strong>Indicadores de 2023</strong></div><span className="ce-chart-unit">NOVO CAGED</span></div>
        <div className="ce-economic-total"><strong>275.319</strong><span>estoque de empregos formais</span></div>
        <div className="ce-economic-kpis"><div><strong>+4.945</strong><span>saldo anual de empregos</span></div><div><strong>+1,83%</strong><span>variação relativa anual</span></div></div>
        <div className="ce-data-note"><span>FONTE E DEFINIÇÃO</span> Ministério do Trabalho e Emprego · Novo CAGED, dados ajustados até junho de 2024. A série pode receber revisões.</div>
      </div>
    </div></section>

    <section className="ce-report ce-report-muted" id="gestao"><div className="ce-wrap">
      <div className="ce-section-heading"><div><span className="ce-section-no">05 <i>/</i> OBSERVATÓRIO DE GESTÃO</span><h2>Gestão pública<br/><em>sem torcida e sem atalho.</em></h2></div><p>A CIVLUMA não atribuirá nota a uma administração com base em impressão ou em um único indicador. A avaliação será multidimensional, comparável e documentada.</p></div>
      <div className="ce-governance-grid">
        <article><HeartPulse/><span>01 / SAÚDE</span><h3>Acesso e resultado</h3><p>Tempo de espera, cobertura da atenção básica, vacinação, produção e indicadores de saúde.</p></article>
        <article><GraduationCap/><span>02 / EDUCAÇÃO</span><h3>Aprendizagem e acesso</h3><p>Vagas, frequência, infraestrutura escolar, IDEB e evolução por etapa de ensino.</p></article>
        <article><BusFront/><span>03 / MOBILIDADE</span><h3>Deslocamento cotidiano</h3><p>Oferta, regularidade, tempo de viagem, acessibilidade e segurança viária.</p></article>
        <article><Home/><span>04 / CIDADE</span><h3>Serviços urbanos</h3><p>Drenagem, zeladoria, iluminação, pavimentação, saneamento e manutenção.</p></article>
        <article><Wallet/><span>05 / FINANÇAS</span><h3>Orçamento e entrega</h3><p>Receita, despesa por estágio, investimento, contratos e execução orçamentária.</p></article>
        <article><Landmark/><span>06 / TRANSPARÊNCIA</span><h3>Controle e resposta</h3><p>Dados abertos, compras públicas, respostas à LAI, ouvidoria e prestação de contas.</p></article>
      </div>
      <div className="ce-governance-note"><ShieldCheck size={18}/><p><strong>Regra editorial:</strong> nenhum índice sintético, nota ou conclusão de desempenho será publicado sem critérios definidos previamente, série comparável, fonte verificável e explicação das limitações. Bons e maus resultados serão tratados com o mesmo padrão.</p></div>
    </div></section>

    <section className="ce-method" id="metodo"><div className="ce-wrap ce-method-grid">
      <div><span className="ce-section-no">06 <i>/</i> PESQUISA PRÓPRIA</span><h2>O que os dados não dizem,<br/><em>a população pode contar.</em></h2><p>O Pulso Urbano SBC é o protocolo proposto para ouvir moradores sobre prioridades, serviços e experiência cotidiana. A pesquisa ainda não foi a campo e, por isso, não há percentuais de opinião ou avaliação de governo publicados.</p>
        <div className="ce-protocol-stamp"><span>STATUS DO ESTUDO</span><strong>DESENHO METODOLÓGICO</strong><small>SEM COLETA · SEM RESULTADOS</small></div>
      </div>
      <div className="ce-method-card">
        <div className="ce-method-card-head"><ClipboardList size={20}/><span>PULSO URBANO SBC · PROTOCOLO 001</span></div>
        <h3>Questionário neutro, perguntas claras.</h3>
        <div className="ce-question"><span>01</span><p>De modo geral, como você avalia os serviços públicos municipais que utiliza?</p></div>
        <div className="ce-question"><span>02</span><p>Quais três áreas deveriam receber maior prioridade no município?</p></div>
        <div className="ce-question"><span>03</span><p>Como você avalia a atuação da Prefeitura nos últimos 12 meses?</p></div>
        <div className="ce-question"><span>04</span><p>Na sua percepção, a situação do seu bairro melhorou, permaneceu igual ou piorou nos últimos 12 meses?</p></div>
        <div className="ce-method-note"><ShieldCheck size={16}/> Todas as perguntas terão opções equilibradas, alternativa “não sabe/não respondeu” quando pertinente e ordem testada em pré-teste cognitivo.</div>
      </div>
    </div></section>

    <section className="ce-report ce-report-light" id="metodologia"><div className="ce-wrap">
      <div className="ce-section-heading"><div><span className="ce-section-no">07 <i>/</i> PLANO DE CAMPO</span><h2>Como produzir uma<br/><em>pesquisa defensável.</em></h2></div><p>O desenho abaixo é uma proposta técnica para orçamento e validação. Não é uma amostra já executada nem uma margem de erro que possa ser atribuída a qualquer enquete online.</p></div>
      <div className="ce-field-grid">
        <div className="ce-field-number"><span>ALVO PRELIMINAR</span><strong>1.200</strong><small>entrevistas completas</small><p>Proposta inicial para uma onda municipal, sujeita a cálculo amostral, orçamento e aprovação de responsável técnico.</p></div>
        <div className="ce-field-steps">
          <div><b>01</b><span><strong>Estratificação territorial</strong><small>Setores censitários do IBGE e distribuição populacional; sem inventar divisões de bairro.</small></span></div>
          <div><b>02</b><span><strong>Seleção probabilística</strong><small>Plano de seleção de domicílios e de um adulto por domicílio, com procedimento documentado.</small></span></div>
          <div><b>03</b><span><strong>Campo multimodo controlado</strong><small>Entrevistas presenciais como eixo; coleta digital complementar somente com controle de cobertura e ponderação.</small></span></div>
          <div><b>04</b><span><strong>Auditoria e ponderação</strong><small>Supervisão, recontato amostral, checagem de duplicidades, não resposta e pesos publicados.</small></span></div>
          <div><b>05</b><span><strong>Publicação integral</strong><small>Questionário, datas, universo, amostra, método, ponderação, limitações e tabelas anonimizadas.</small></span></div>
        </div>
      </div>
      <div className="ce-data-note"><span>MARGEM DE ERRO</span> Uma referência de ±2,8 pontos percentuais a 95% de confiança seria apenas a aproximação teórica para 1.200 entrevistas em amostragem aleatória simples, com proporção de 50%. O desenho real pode exigir efeito de conglomerados, ponderação e ajuste de não resposta. Se a coleta for não probabilística ou aberta na internet, não será anunciada margem de erro probabilística.</div>
    </div></section>

    <section className="ce-report ce-report-muted" id="eleitoral"><div className="ce-wrap ce-report-grid">
      <div className="ce-report-copy"><span className="ce-section-no">08 <i>/</i> CENÁRIOS ELEITORAIS</span><h2>Sem fabricar<br/><em>cenários ou favoritos.</em></h2><p>O módulo eleitoral será separado do monitoramento de serviços e da avaliação administrativa. Intenção de voto, rejeição e conhecimento de nomes só serão apresentados quando houver pesquisa própria efetivamente realizada, com metodologia divulgada e revisão jurídica.</p><div className="ce-insight"><span>CONFORMIDADE</span><strong>Pesquisa eleitoral exige procedimento próprio.</strong><p>Em ano eleitoral, levantamentos de opinião pública relativos às eleições ou a possíveis candidaturas, destinados ao conhecimento público, devem observar as regras do TSE e o registro no PesqEle dentro do prazo aplicável.</p></div><Source href="https://www.tse.jus.br/eleicoes/pesquisas-eleitorais/pesquisas-eleitorais">Consultar regras oficiais do TSE</Source></div>
      <div className="ce-election-panel"><div className="ce-election-top"><span>PROTOCOLO DE PUBLICAÇÃO</span><span>ELEIÇÕES</span></div><div className="ce-election-line"><b>01</b><span><strong>Identificação do contratante</strong><small>Responsável financeiro e origem dos recursos.</small></span></div><div className="ce-election-line"><b>02</b><span><strong>Plano amostral e questionário</strong><small>Universo, método, período, ponderação e instrumento.</small></span></div><div className="ce-election-line"><b>03</b><span><strong>Registro e conferência</strong><small>Checagem do PesqEle e das normas vigentes antes da divulgação.</small></span></div><div className="ce-election-line"><b>04</b><span><strong>Resultado sem edição política</strong><small>Publicação de todos os resultados relevantes, inclusive os desfavoráveis.</small></span></div></div>
    </div></section>

    <section className="ce-overview ce-sources" id="fontes"><div className="ce-wrap">
      <div className="ce-section-heading"><div><span className="ce-section-no">09 <i>/</i> RASTREABILIDADE</span><h2>De onde vem<br/><em>cada informação.</em></h2></div><p>O leitor deve conseguir abrir a fonte, localizar o indicador e entender o ano de referência. Esta lista é o registro documental usado nesta edição.</p></div>
      <div className="ce-source-list">{sources.map((item,index)=><a href={item.href} target="_blank" rel="noreferrer" className="ce-source-row" key={item.name}><span className="ce-source-index">{String(index+1).padStart(2,"0")}</span><span className="ce-source-copy"><strong>{item.name}</strong><small>{item.description}</small></span><span className="ce-source-tag">{item.tag}</span><ArrowUpRight size={16}/></a>)}</div>
      <div className="ce-version-note"><span>FICHA DE EDIÇÃO</span><div><strong>Caderno 001 · versão 1.1</strong><small>Atualização editorial: 10 de dezembro de 2026 · Município-piloto: São Bernardo do Campo · Dados com anos de referência explicitados individualmente.</small></div></div>
    </div></section>

    <section className="ce-next"><div className="ce-wrap ce-next-inner"><span className="ce-section-no">CIVLUMA <i>/</i> INTELIGÊNCIA MUNICIPAL</span><h2>Mais transparência<br/><em>em cada conclusão.</em></h2><p>O compromisso é simples: nenhuma conclusão sem método, nenhum número sem fonte e nenhuma pesquisa apresentada como realizada antes de ir a campo.</p><Link href="/#projeto" className="ce-next-button">Conheça o projeto institucional <ArrowUpRight size={15}/></Link></div></section>
    <footer className="ce-footer"><div className="ce-wrap"><div className="ce-footer-main"><Link href="/" className="ce-brand"><span className="ce-brand-mark">C</span><span><strong>CIVLUMA</strong><small>INTELIGÊNCIA MUNICIPAL</small></span></Link><p>Pesquisa, dados e inteligência territorial.<br/>São Bernardo do Campo · São Paulo · Brasil</p></div><div className="ce-footer-bottom"><span>© 2026 CIVLUMA</span><span>CADERNO TÉCNICO 001 · VERSÃO 1.1</span><span>FONTES E MÉTODO IDENTIFICADOS</span><a className="ce-back-top" href="#top">VOLTAR AO INÍCIO ↑</a></div></div></footer>
  </main>;
}

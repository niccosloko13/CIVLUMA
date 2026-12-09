"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  Activity, ArrowUpRight, BarChart3, BookOpen, Building2, CheckCircle2,
  ClipboardList, Database, FileText, Globe2, LogOut, MapPinned, Menu,
  Plus, RefreshCw, ShieldCheck, Users, X, LockKeyhole, Search, ExternalLink,
} from "lucide-react";

type User = { id: string; email: string; role: string; organization_id: string };
type Summary = { municipality: string; municipality_code: string; surveys: number; catalogued_sources: number; active_interviewers: number | null; validated_responses: number | null; data_ingestion_status: string };
type Survey = { id: string; title: string; purpose: string; target_population: string; methodology_status: string; collection_modes: string[]; created_at: string; municipality_name: string };
type Source = { id: string; name: string; institution: string; category: string; url: string; description: string; integration_status: string };

const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

async function request<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json");
  headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || `Falha na solicitação (${response.status})`);
  }
  return response.json();
}

const nav = [
  { id: "overview", label: "Visão geral", icon: Activity },
  { id: "surveys", label: "Pesquisas", icon: ClipboardList },
  { id: "sources", label: "Fontes de dados", icon: Database },
  { id: "fieldwork", label: "Operação de campo", icon: Users },
  { id: "territory", label: "Território", icon: MapPinned },
  { id: "reports", label: "Relatórios", icon: FileText },
];

export default function Home() {
  const [token, setToken] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const [active, setActive] = useState("overview");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showNewSurvey, setShowNewSurvey] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState("");
  const [surveyForm, setSurveyForm] = useState({ title: "", purpose: "", target_population: "", face_to_face: true, online: true, telephone: false });

  const loadData = useCallback(async (authToken: string) => {
    setLoading(true); setError("");
    try {
      const [me, stats, projectRows, sourceRows] = await Promise.all([
        request<User>("/api/v1/auth/me", authToken),
        request<Summary>("/api/v1/dashboard/summary", authToken),
        request<Survey[]>("/api/v1/surveys", authToken),
        request<Source[]>("/api/v1/sources", authToken),
      ]);
      setUser(me); setSummary(stats); setSurveys(projectRows); setSources(sourceRows);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Não foi possível carregar o sistema";
      setError(message);
      if (message.includes("Sessão") || message.includes("Autenticação")) { sessionStorage.removeItem("civluma_token"); setToken(""); setUser(null); }
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem("civluma_token");
    if (saved) setToken(saved);
  }, []);
  useEffect(() => { if (token) loadData(token); }, [token, loadData]);

  async function signIn(event: FormEvent) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const response = await fetch(`${API}/api/v1/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Não foi possível entrar");
      sessionStorage.setItem("civluma_token", data.access_token);
      setToken(data.access_token); setPassword("");
    } catch (err) { setError(err instanceof Error ? err.message : "Erro de autenticação"); }
    finally { setLoading(false); }
  }

  function signOut() { sessionStorage.removeItem("civluma_token"); setToken(""); setUser(null); setSummary(null); }

  async function createSurvey(event: FormEvent) {
    event.preventDefault(); if (!token) return;
    const modes = [surveyForm.face_to_face && "face_to_face", surveyForm.online && "online", surveyForm.telephone && "telephone"].filter(Boolean) as string[];
    if (!modes.length) { setError("Selecione pelo menos uma modalidade de coleta."); return; }
    try {
      await request<Survey>("/api/v1/surveys", token, { method: "POST", body: JSON.stringify({ title: surveyForm.title, purpose: surveyForm.purpose, target_population: surveyForm.target_population, collection_modes: modes }) });
      setSurveyForm({ title: "", purpose: "", target_population: "", face_to_face: true, online: true, telephone: false });
      setShowNewSurvey(false); setNotice("Projeto de pesquisa cadastrado."); await loadData(token);
    } catch (err) { setError(err instanceof Error ? err.message : "Não foi possível cadastrar a pesquisa"); }
  }

  const filteredSurveys = useMemo(() => surveys.filter(s => `${s.title} ${s.purpose}`.toLowerCase().includes(query.toLowerCase())), [surveys, query]);

  if (!token || !user) {
    return <main className="login-shell">
      <div className="login-brand"><div className="brand-symbol">C</div><div><div className="brand-name">CIVLUMA</div><div className="brand-sub">INTELIGÊNCIA PÚBLICA</div></div></div>
      <section className="login-card">
        <div className="login-icon"><LockKeyhole size={22}/></div>
        <div className="eyebrow">AMBIENTE INSTITUCIONAL</div>
        <h1>Acesse sua plataforma</h1>
        <p>Entre com suas credenciais administrativas para acessar o CIVLUMA.</p>
        <form onSubmit={signIn} className="login-form">
          <label>E-mail institucional<input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@empresa.com.br" required/></label>
          <label>Senha<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Sua senha" required/></label>
          {error && <div className="error-box">{error}</div>}
          <button className="primary-button" disabled={loading}>{loading ? "Verificando..." : "Entrar na plataforma"}</button>
        </form>
        <div className="login-foot"><ShieldCheck size={14}/> Acesso protegido · CIVLUMA 0.2.1</div>
      </section>
      <div className="login-bottom">INTELIGÊNCIA PARA COMPREENDER CIDADES</div>
    </main>;
  }

  return <main className="app-shell">
    <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
      <div className="brand-row"><div className="brand-symbol">C</div><div><div className="brand-name">CIVLUMA</div><div className="brand-sub">INTELIGÊNCIA PÚBLICA</div></div><button className="mobile-close" onClick={() => setMobileNav(false)} aria-label="Fechar menu"><X size={18}/></button></div>
      <div className="workspace-label">ESPAÇO DE TRABALHO</div>
      <div className="workspace-card"><div className="workspace-icon"><Building2 size={17}/></div><div><strong>São Bernardo do Campo</strong><span>Município piloto · SP</span></div></div>
      <div className="nav-caption">PLATAFORMA</div>
      <nav className="navigation">{nav.map(item => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => { setActive(item.id); setMobileNav(false); setError(""); setNotice(""); }}><Icon size={17}/>{item.label}{item.id === "surveys" && surveys.length > 0 && <span className="nav-count">{surveys.length}</span>}</button>; })}</nav>
      <div className="sidebar-bottom"><div className="secure-status"><span className="secure-dot"/> Ambiente conectado</div><div className="sidebar-user"><div className="avatar">{user.email.slice(0,1).toUpperCase()}</div><div className="user-data"><strong>{user.email}</strong><span>Administrador</span></div><button className="icon-button logout" onClick={signOut} title="Sair"><LogOut size={16}/></button></div></div>
    </aside>
    {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Fechar menu"/>}
    <section className="main-area">
      <header className="topbar"><div className="heading-group"><button className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Abrir menu"><Menu size={20}/></button><div><div className="eyebrow">CENTRAL DE INTELIGÊNCIA MUNICIPAL</div><h1>{nav.find(x => x.id === active)?.label || "Visão geral"}</h1></div></div><div className="top-actions"><span className="top-city"><MapPinned size={14}/> SÃO BERNARDO DO CAMPO · SP</span><button className="icon-button" onClick={() => loadData(token)} title="Atualizar"><RefreshCw size={16}/></button></div></header>
      {error && <div className="alert error-box"><span>{error}</span><button onClick={() => setError("")}><X size={15}/></button></div>}
      {notice && <div className="alert success-box"><CheckCircle2 size={16}/><span>{notice}</span><button onClick={() => setNotice("")}><X size={15}/></button></div>}

      {active === "overview" && <>
        <section className="hero-panel"><div><div className="hero-kicker">MUNICÍPIO PILOTO · CÓDIGO IBGE 3548708</div><h2>São Bernardo do Campo</h2><p>Dados, pesquisas e indicadores organizados em um só lugar.</p></div><div className="hero-emblem"><Building2 size={27}/><span>SÃO PAULO<br/>BRASIL</span></div></section>
        <section className="metric-grid">
          <article className="metric-card"><span className="metric-label">Projetos de pesquisa</span><strong>{summary?.surveys ?? "—"}</strong><span className="metric-note">Cadastrados nesta organização</span></article>
          <article className="metric-card"><span className="metric-label">Fontes catalogadas</span><strong>{summary?.catalogued_sources ?? "—"}</strong><span className="metric-note">Integrações ainda não ativadas</span></article>
          <article className="metric-card"><span className="metric-label">Entrevistadores ativos</span><strong>{summary?.active_interviewers ?? "—"}</strong><span className="metric-note">Módulo de campo em construção</span></article>
          <article className="metric-card"><span className="metric-label">Respostas validadas</span><strong>{summary?.validated_responses ?? "—"}</strong><span className="metric-note">Coleta ainda não iniciada</span></article>
        </section>
        <div className="section-title"><div><h3>Módulos da CIVLUMA</h3><p>Estrutura operacional da plataforma</p></div><span className="version-tag">VERSÃO 0.2.1 · MVP</span></div>
        <section className="module-grid">{[
          [Building2,"Observatório municipal","Orçamento, contratos, obras e serviços públicos.","Fundação"],
          [ClipboardList,"Instituto de pesquisa","Projetos, questionários, amostras e metodologia.","Ativo: cadastro"],
          [MapPinned,"Inteligência territorial","Bairros, regiões e indicadores geográficos.","Planejado"],
          [BarChart3,"Cenário eleitoral","Dados oficiais, histórico e pesquisas documentadas.","Planejado"],
          [FileText,"Relatórios","Estudos rastreáveis com fontes e períodos.","Planejado"],
          [ShieldCheck,"Auditoria e segurança","Permissões, trilhas de auditoria e qualidade.","Fundação"],
        ].map(([Icon,title,desc,status]) => { const I = Icon as typeof Activity; return <article className="module-card" key={title as string}><div className="module-top"><div className="module-icon"><I size={19}/></div><span className="module-status">{status as string}</span></div><h4>{title as string}</h4><p>{desc as string}</p></article>; })}</section>
        <section className="integrity-note"><ShieldCheck size={19}/><div><strong>Integridade dos dados</strong><p>Não há indicadores municipais importados nem resultados de pesquisa fictícios. Os números exibidos vêm do banco de dados operacional.</p></div></section>
      </>}

      {active === "surveys" && <>
        <div className="page-intro"><div><h2>Projetos de pesquisa</h2><p>Cadastre e organize pesquisas presenciais, digitais e telefônicas.</p></div><button className="primary-button compact" onClick={() => setShowNewSurvey(true)}><Plus size={16}/> Nova pesquisa</button></div>
        <div className="toolbar"><div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar projetos..."/></div><span className="result-count">{filteredSurveys.length} projeto(s)</span></div>
        {filteredSurveys.length ? <div className="table-wrap"><table><thead><tr><th>PROJETO</th><th>POPULAÇÃO-ALVO</th><th>COLETA</th><th>STATUS</th></tr></thead><tbody>{filteredSurveys.map(s => <tr key={s.id}><td><strong>{s.title}</strong><small>{s.municipality_name} · {new Date(s.created_at).toLocaleDateString("pt-BR")}</small></td><td>{s.target_population}</td><td><div className="mode-tags">{s.collection_modes.map(m => <span key={m}>{m === "face_to_face" ? "Presencial" : m === "online" ? "Internet" : "Telefone"}</span>)}</div></td><td><span className="status-pill">{s.methodology_status === "draft" ? "Rascunho" : s.methodology_status}</span></td></tr>)}</tbody></table></div> : <div className="empty-state"><div className="empty-icon"><ClipboardList size={24}/></div><h3>Nenhum projeto cadastrado</h3><p>Crie o primeiro projeto de pesquisa da CIVLUMA. A coleta só será habilitada após aprovação metodológica e jurídica.</p><button className="secondary-button" onClick={() => setShowNewSurvey(true)}><Plus size={15}/> Cadastrar projeto</button></div>}
      </>}

      {active === "sources" && <>
        <div className="page-intro"><div><h2>Catálogo de fontes</h2><p>Fontes públicas selecionadas para futuras integrações.</p></div><span className="version-tag">{sources.length} FONTES NO CATÁLOGO</span></div>
        <div className="source-grid">{sources.map(s => <article className="source-card" key={s.id}><div className="source-top"><div className="source-icon"><Globe2 size={19}/></div><span className="status-pill">Catalogada</span></div><h3>{s.name}</h3><div className="source-institution">{s.institution}</div><p>{s.description}</p><a href={s.url} target="_blank" rel="noreferrer">Abrir fonte oficial <ExternalLink size={13}/></a></article>)}</div>
        <div className="integrity-note"><Database size={18}/><div><strong>Catálogo não significa integração</strong><p>Essas fontes estão cadastradas para planejamento. Nenhum dado foi extraído ou sincronizado automaticamente nesta versão.</p></div></div>
      </>}

      {active === "fieldwork" && <><div className="page-intro"><div><h2>Operação de campo</h2><p>Estrutura para entrevistas presenciais e coleta digital.</p></div><span className="version-tag">PRÓXIMA FASE</span></div><div className="roadmap-panel"><div className="roadmap-icon"><Users size={24}/></div><h3>Coleta multimodo em desenvolvimento</h3><p>O próximo módulo terá aplicativo Android com funcionamento offline, atribuição de equipes, sincronização segura e painel de supervisão.</p><div className="roadmap-list"><span><CheckCircle2 size={15}/> Cadastro de projetos de pesquisa</span><span><CheckCircle2 size={15}/> Registro de modalidade presencial e online</span><span><Activity size={15}/> Aplicativo offline e sincronização — pendente</span><span><Activity size={15}/> Auditoria de entrevistas — pendente</span></div></div></>}

      {active === "territory" && <><div className="page-intro"><div><h2>Inteligência territorial</h2><p>Estrutura geográfica para organizar indicadores municipais.</p></div><span className="version-tag">PRÓXIMA FASE</span></div><div className="roadmap-panel"><div className="roadmap-icon"><MapPinned size={24}/></div><h3>Base territorial ainda não importada</h3><p>O módulo será conectado a setores censitários e limites geográficos oficiais. Nenhum mapa de indicadores será exibido até que existam dados validados.</p></div></>}

      {active === "reports" && <><div className="page-intro"><div><h2>Relatórios</h2><p>Documentos técnicos e resultados com rastreabilidade.</p></div><span className="version-tag">PRÓXIMA FASE</span></div><div className="roadmap-panel"><div className="roadmap-icon"><BookOpen size={24}/></div><h3>Central de relatórios</h3><p>Os relatórios serão habilitados após a integração das fontes e a implementação do fluxo de revisão técnica. Cada afirmação deverá apontar para sua evidência.</p></div></>}

      <footer className="page-footer"><span>CIVLUMA · INTELIGÊNCIA PÚBLICA</span><span>Ambiente de desenvolvimento · 0.2.1</span></footer>
    </section>

    {showNewSurvey && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setShowNewSurvey(false); }}><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><div className="eyebrow">INSTITUTO DE PESQUISA</div><h2 id="modal-title">Novo projeto</h2></div><button className="icon-button" onClick={() => setShowNewSurvey(false)} aria-label="Fechar"><X size={18}/></button></div><form className="survey-form" onSubmit={createSurvey}><label>Nome do projeto<input required minLength={3} value={surveyForm.title} onChange={e => setSurveyForm({...surveyForm,title:e.target.value})} placeholder="Ex. Retrato de São Bernardo — Edição 01"/></label><label>Objetivo da pesquisa<textarea required minLength={5} value={surveyForm.purpose} onChange={e => setSurveyForm({...surveyForm,purpose:e.target.value})} placeholder="Descreva o que a pesquisa pretende medir..." rows={3}/></label><label>População-alvo<input required minLength={3} value={surveyForm.target_population} onChange={e => setSurveyForm({...surveyForm,target_population:e.target.value})} placeholder="Ex. Residentes com 16 anos ou mais"/></label><fieldset><legend>Modalidades previstas</legend><label className="check-row"><input type="checkbox" checked={surveyForm.face_to_face} onChange={e => setSurveyForm({...surveyForm,face_to_face:e.target.checked})}/> Presencial (F2F)</label><label className="check-row"><input type="checkbox" checked={surveyForm.online} onChange={e => setSurveyForm({...surveyForm,online:e.target.checked})}/> Internet (CAWI)</label><label className="check-row"><input type="checkbox" checked={surveyForm.telephone} onChange={e => setSurveyForm({...surveyForm,telephone:e.target.checked})}/> Telefone (CATI)</label></fieldset><div className="form-disclaimer"><ShieldCheck size={16}/> O cadastro cria somente um projeto em rascunho. Não inicia coleta nem define representatividade estatística.</div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowNewSurvey(false)}>Cancelar</button><button className="primary-button" disabled={loading}>Salvar projeto</button></div></form></section></div>}
  </main>;
}

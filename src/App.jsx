import React, { useState } from 'react';

const seed = {
  users: [
    { id: 1, name: 'Aluno de demonstração', user: 'aluno', password: 'demo123', role: 'aluno', email: 'aluno@exemplo.com' },
    { id: 2, name: 'Professor de demonstração', user: 'professor', password: 'demo123', role: 'professor', email: 'professor@exemplo.com' },
    { id: 3, name: 'Administrador', user: 'admin', password: 'demo123', role: 'admin', email: 'admin@exemplo.com' }
  ],
  students: [
    { id: 1, name: 'Ana Silva', user: 'ana.silva', class: '2º A', email: 'ana@exemplo.com', status: 'Ativo' },
    { id: 2, name: 'Bruno Costa', user: 'bruno.costa', class: '2º A', email: 'bruno@exemplo.com', status: 'Ativo' },
    { id: 3, name: 'Carla Souza', user: 'carla.souza', class: '1º B', email: 'carla@exemplo.com', status: 'Ativo' }
  ],
  teachers: [
    { id: 1, name: 'Mariana Lima', subject: 'Matemática', email: 'mariana@exemplo.com' },
    { id: 2, name: 'Rafael Alves', subject: 'História', email: 'rafael@exemplo.com' }
  ],
  classes: [
    { id: 1, name: '2º A', level: 'Ensino Médio', shift: 'Matutino', year: '2026' },
    { id: 2, name: '1º B', level: 'Ensino Médio', shift: 'Vespertino', year: '2026' }
  ],
  grades: [
    { id: 1, student: 'Ana Silva', subject: 'Matemática', term: '3º trimestre', grade: 8.7 },
    { id: 2, student: 'Ana Silva', subject: 'Português', term: '3º trimestre', grade: 9.0 },
    { id: 3, student: 'Bruno Costa', subject: 'Matemática', term: '3º trimestre', grade: 7.5 }
  ],
  attendance: [
    { id: 1, student: 'Ana Silva', subject: 'Matemática', date: '2026-11-24', status: 'Presente' },
    { id: 2, student: 'Bruno Costa', subject: 'História', date: '2026-11-24', status: 'Ausente' },
    { id: 3, student: 'Carla Souza', subject: 'Português', date: '2026-11-24', status: 'Presente' }
  ],
  notices: [
    { id: 1, title: 'Período de avaliações', body: 'Consulte o calendário e confirme os conteúdos com seus professores.', date: '24/11/2026' },
    { id: 2, title: 'Reunião pedagógica', body: 'Comunicado demonstrativo da coordenação escolar.', date: '20/11/2026' }
  ],
  tasks: [{ id: 1, title: 'Lista de exercícios de Matemática', subject: 'Matemática', due: '2026-11-28', class: '2º A' }]
};

const menus = {
  aluno: [['inicio','⌂','Visão geral'],['boletim','▤','Meu boletim'],['frequencia','◷','Minha frequência'],['tarefas','✓','Atividades'],['calendario','▦','Calendário'],['avisos','♧','Comunicados'],['perfil','◎','Meu perfil'],['suporte','?','Suporte']],
  professor: [['inicio','⌂','Visão geral'],['turmas','▧','Minhas turmas'],['notas','▤','Lançar notas'],['chamada','◷','Registrar frequência'],['tarefas','✓','Atividades'],['avisos','♧','Comunicados'],['suporte','?','Suporte']],
  admin: [['inicio','⌂','Visão geral'],['alunos','♙','Alunos'],['professores','♟','Professores'],['turmas','▧','Turmas'],['notas','▤','Notas'],['frequencia','◷','Frequência'],['tarefas','✓','Atividades'],['avisos','♧','Comunicados'],['suporte','?','Suporte']]
};
const names = { aluno: 'Aluno de demonstração', professor: 'Professor de demonstração', admin: 'Administrador' };
const faqs = [
  ['Como faço para entrar no portal?', 'Digite seu usuário e sua senha, selecione o perfil correspondente e toque em Entrar.'],
  ['Esqueci meu usuário ou minha senha. O que faço?', 'A recuperação ainda não está disponível neste protótipo. Procure o administrador da escola.'],
  ['Como crio uma conta?', 'Use Criar uma conta na tela de acesso e preencha seus dados com informações fictícias.'],
  ['Por que não consigo acessar?', 'Confira usuário, senha e perfil selecionado.'],
  ['Meus dados aparecem em outro dispositivo?', 'Não. Neste protótipo, os dados são armazenados apenas neste navegador.'],
  ['Onde encontro notas, frequência e atividades?', 'Use o menu de navegação. As opções variam conforme seu perfil.'],
  ['Como falo com o suporte da escola?', 'Procure a secretaria ou o administrador da instituição para dúvidas oficiais.']
];

function loadDb() {
  try { return JSON.parse(localStorage.getItem('portal_escolar_db')) || seed; }
  catch { return seed; }
}

function Table({ headers, rows, empty = 'Nenhum registro encontrado.' }) {
  return <div className="table-wrap"><table className="table"><thead><tr>{headers.map(h => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.length ? rows : <tr><td colSpan={headers.length} className="empty">{empty}</td></tr>}</tbody></table></div>;
}

function Modal({ title, onClose, children }) {
  return <div className="modal" role="dialog" aria-modal="true"><div className="panel">
    <div className="modal-head"><h3>{title}</h3><button className="close" onClick={onClose} aria-label="Fechar">×</button></div>{children}
  </div></div>;
}

function Field({ label, name, type = 'text', placeholder }) {
  return <div className="field"><label>{label}</label><input name={name} type={type} placeholder={placeholder} required /></div>;
}

export default function App() {
  const [db, setDb] = useState(loadDb);
  const [current, setCurrent] = useState(null);
  const [page, setPage] = useState('inicio');
  const [loginError, setLoginError] = useState('');
  const [login, setLogin] = useState({ user: '', pass: '', role: 'aluno' });
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');

  function save(next) {
    setDb(next);
    localStorage.setItem('portal_escolar_db', JSON.stringify(next));
  }

  function authenticate(event) {
    event?.preventDefault();
    const account = db.users.find(item =>
      item.user.toLowerCase() === login.user.trim().toLowerCase() &&
      item.password === login.pass.trim() && item.role === login.role
    );
    if (account) {
      setCurrent({ role: account.role, name: account.name });
      setPage('inicio');
      setLoginError('');
      sessionStorage.setItem('portal_demo_role', account.role);
    } else setLoginError('Acesso não autorizado. Confira usuário, senha e perfil selecionado.');
  }

  function quickLogin(role) {
    const account = db.users.find(item => item.role === role);
    if (!account) return;
    setLogin({ user: role, pass: 'demo123', role });
    setCurrent({ role: account.role, name: account.name });
    setPage('inicio');
    setLoginError('');
    sessionStorage.setItem('portal_demo_role', role);
  }

  function logout() {
    setCurrent(null);
    setMenuOpen(false);
    sessionStorage.removeItem('portal_demo_role');
    setLogin({ user: '', pass: '', role: 'aluno' });
  }

  function openEntityModal(type) {
    const configs = {
      student: ['Cadastrar aluno',['Nome completo','Turma','E-mail'],['name','class','email'],['text','text','email']],
      teacher: ['Cadastrar professor',['Nome completo','Disciplina','E-mail'],['name','subject','email'],['text','text','email']],
      class: ['Cadastrar turma',['Nome da turma','Etapa','Turno','Ano letivo'],['name','level','shift','year'],['text','text','text','text']],
      grade: ['Lançar nota',['Nome do aluno','Disciplina','Período','Nota (0 a 10)'],['student','subject','term','grade'],['text','text','text','number']],
      attendance: ['Registrar frequência',['Nome do aluno','Disciplina','Data'],['student','subject','date'],['text','text','date']],
      task: ['Publicar atividade',['Título','Disciplina','Turma','Data de entrega'],['title','subject','class','due'],['text','text','text','date']],
      notice: ['Novo comunicado',['Título','Data','Mensagem'],['title','date','body'],['text','text','textarea']]
    };
    const [title, labels, names, types] = configs[type];
    setModal({ type, title, labels, names, types });
  }

  function submitEntity(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const next = { ...db };
    if (modal.type === 'student') next.students = [...db.students, { id: Date.now(), ...data, status: 'Ativo' }];
    if (modal.type === 'teacher') next.teachers = [...db.teachers, { id: Date.now(), ...data }];
    if (modal.type === 'class') next.classes = [...db.classes, { id: Date.now(), ...data }];
    if (modal.type === 'grade') next.grades = [...db.grades, { id: Date.now(), ...data, grade: Math.max(0, Math.min(10, Number(data.grade))) }];
    if (modal.type === 'attendance') next.attendance = [...db.attendance, { id: Date.now(), ...data }];
    if (modal.type === 'task') next.tasks = [...db.tasks, { id: Date.now(), ...data }];
    if (modal.type === 'notice') next.notices = [{ id: Date.now(), ...data }, ...db.notices];
    save(next);
    setModal(null);
  }

  if (!current) {
    return <>
      <section id="login"><div className="login-wrap"><header className="brand"><div className="mark">▦</div><h1>Nexo Escolar</h1><p>GESTÃO ESCOLAR CONECTADA, SIMPLES E EFICIENTE</p></header>
        <div className="panel"><h2>Entrar no sistema</h2><p className="muted">Acesse com seu usuário e selecione o perfil de demonstração.</p>
          <form onSubmit={authenticate}>
            <div className="field"><label htmlFor="user">Usuário</label><input id="user" value={login.user} onChange={e => setLogin(v => ({ ...v, user: e.target.value }))} placeholder="Digite o usuário" autoComplete="username" required /></div>
            <div className="field"><label htmlFor="pass">Senha</label><input id="pass" type="password" value={login.pass} onChange={e => setLogin(v => ({ ...v, pass: e.target.value }))} placeholder="Digite a senha" autoComplete="current-password" required /></div>
            <div className="field"><label htmlFor="role">Perfil de acesso</label><select id="role" value={login.role} onChange={e => setLogin(v => ({ ...v, role: e.target.value }))}><option value="aluno">Aluno</option><option value="professor">Professor</option><option value="admin">Administrador</option></select></div>
            <button className="primary full" type="submit">ENTRAR</button><div className="error">{loginError}</div>
          </form>
          <button type="button" className="secondary full register-trigger" onClick={() => setModal({ type: 'register', error: '' })}>CRIAR UMA CONTA</button>
          <div className="demo"><b>Contas fictícias para testar:</b><br />Aluno: <b>aluno</b> / <b>demo123</b><br />Professor: <b>professor</b> / <b>demo123</b><br />Administrador: <b>admin</b> / <b>demo123</b><br /><span style={{ color: '#8a4b12' }}>Protótipo: não use senhas ou dados pessoais reais.</span>
            <div className="quick-logins">{['aluno','professor','admin'].map(role => <button key={role} type="button" className="secondary quick-login" onClick={() => quickLogin(role)}>{role === 'aluno' ? 'Entrar como aluno' : role === 'professor' ? 'Como professor' : 'Como admin'}</button>)}</div>
          </div>
        </div>
        <div className="muted" style={{ textAlign: 'center', marginTop: 15, fontSize: 11 }}>Ambiente demonstrativo • Dados armazenados apenas neste navegador</div>
      </div></section>
      {modal?.type === 'register' && <Modal title="Criar conta" onClose={() => setModal(null)}><form onSubmit={submitRegister} className="form-grid">
        <Field label="Nome completo" name="name" placeholder="Seu nome" /><Field label="Nome de usuário" name="user" placeholder="ex: maria.santos" /><Field label="E-mail" name="email" type="email" placeholder="voce@escola.com" /><Field label="Senha" name="password" type="password" placeholder="Mínimo 6 caracteres" />
        <div className="field"><label>Tipo de conta</label><select name="role" required><option value="aluno">Aluno</option><option value="professor">Professor</option><option value="admin">Administrador</option></select></div>
        <div className="wide hint">Esta demonstração salva a conta somente neste navegador. Não use uma senha real.</div><div className="wide error">{modal.error || ''}</div><div className="wide actions"><button className="primary" type="submit">CRIAR CONTA</button></div>
      </form></Modal>}
    </>;
  }

  function submitRegister(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    data.name = data.name.trim();
    data.user = data.user.trim().toLowerCase();
    data.email = data.email.trim().toLowerCase();
    data.password = data.password.trim();
    if (data.password.length < 6) { setModal(v => ({ ...v, error: 'A senha deve ter pelo menos 6 caracteres.' })); return; }
    if (db.users.some(item => item.user.toLowerCase() === data.user)) { setModal(v => ({ ...v, error: 'Este nome de usuário já está cadastrado.' })); return; }
    const next = { ...db, users: [...db.users, { id: Date.now(), ...data }] };
    if (data.role === 'aluno') next.students = [...db.students, { id: Date.now(), name: data.name, user: data.user, class: 'Não definida', email: data.email, status: 'Ativo' }];
    if (data.role === 'professor') next.teachers = [...db.teachers, { id: Date.now(), name: data.name, subject: 'Não definida', email: data.email }];
    save(next);
    setModal(null);
    setLogin({ user: data.user, pass: data.password, role: data.role });
    setLoginError('Conta criada com sucesso. Clique em ENTRAR para acessar.');
  }

  const role = current.role;
  const head = (title, sub, tag) => <div className="head"><div><div className="eyebrow">{role.toUpperCase()} • NEXO ESCOLAR</div><h2>{title}</h2><div className="muted">{sub}</div></div>
    <div className="head-tools">{tag && <span className="badge info">{tag}</span>}<button type="button" className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span className="hamburger-icon" aria-hidden="true" /></button></div></div>;

  function pageContent() {
    if (page === 'inicio') {
      const stats = role === 'aluno'
        ? [['Média demonstrativa','8,6','Notas cadastradas'],['Frequência','96%','Presença ilustrativa'],['Atividades',db.tasks.length,'Atividades publicadas'],['Comunicados',db.notices.length,'Avisos disponíveis']]
        : role === 'professor'
          ? [['Turmas',db.classes.length,'Turmas cadastradas'],['Alunos',db.students.length,'Alunos no exemplo'],['Notas lançadas',db.grades.length,'Registros demonstrativos'],['Atividades',db.tasks.length,'Atividades publicadas']]
          : [['Alunos',db.students.length,'Cadastros de demonstração'],['Professores',db.teachers.length,'Cadastros de demonstração'],['Turmas',db.classes.length,'Turmas cadastradas'],['Comunicados',db.notices.length,'Avisos publicados']];
      return <>{head('Bem-vindo(a)!','Resumo das informações do ambiente escolar.','Ano letivo 2026')}<div className="grid stats">{stats.map(s => <div className="card" key={s[0]}><div className="stat-label">{s[0]}</div><div className="stat-value">{s[1]}</div><div className="stat-note">{s[2]}</div></div>)}</div>
        <div className="grid two"><div className="card"><h3>Atalhos</h3><div className="item">Consulte as informações usando o menu lateral.<small>As opções disponíveis variam conforme seu perfil.</small></div><div className="item">Dados de demonstração editáveis neste navegador.<small>Não representam registros oficiais de uma escola.</small></div></div>
        <div className="card"><h3>Comunicados recentes</h3>{db.notices.slice(0,3).map(n => <div className="item" key={n.id}><b>{n.title}</b><small>{n.date} • {n.body}</small></div>)}</div></div></>;
    }
    if (page === 'alunos') {
      const list = db.students.filter(s => `${s.name}${s.class}${s.email}`.toLowerCase().includes(search.toLowerCase()));
      return <>{head('Gestão de alunos','Cadastre, pesquise e acompanhe estudantes.')}<div className="card"><div className="toolbar"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar aluno..." /><button className="primary" onClick={() => openEntityModal('student')}>+ Novo aluno</button></div>
        <Table headers={['Nome','Turma','E-mail','Status','Ações']} rows={list.map(s => <tr key={s.id}><td>{s.name}</td><td>{s.class}</td><td>{s.email}</td><td><span className="badge">Ativo</span></td><td><button className="secondary" onClick={() => { if (confirm('Excluir este aluno do protótipo?')) save({ ...db, students: db.students.filter(x => x.id !== s.id) }); }}>Excluir</button></td></tr>)} /></div></>;
    }
    if (page === 'professores') return <>{head('Gestão de professores','Cadastro e organização do corpo docente.')}<div className="card"><div className="toolbar"><button className="primary" onClick={() => openEntityModal('teacher')}>+ Novo professor</button></div><Table headers={['Nome','Disciplina','E-mail']} rows={db.teachers.map(t => <tr key={t.id}><td>{t.name}</td><td>{t.subject}</td><td>{t.email}</td></tr>)} /></div></>;
    if (page === 'turmas') return <>{head('Turmas','Consulte as turmas e suas informações.')}<div className="card">{role === 'admin' && <div className="toolbar"><button className="primary" onClick={() => openEntityModal('class')}>+ Nova turma</button></div>}<Table headers={['Turma','Etapa','Turno','Ano']} rows={db.classes.map(c => <tr key={c.id}><td>{c.name}</td><td>{c.level}</td><td>{c.shift}</td><td>{c.year}</td></tr>)} /></div></>;
    if (page === 'boletim' || page === 'notas') { const rows = db.grades.filter(g => role !== 'aluno' || g.student === 'Ana Silva'); return <>{head(role === 'aluno' ? 'Meu boletim' : 'Lançamento de notas','Notas de exemplo por estudante e disciplina.')}<div className="card">{role !== 'aluno' && <div className="toolbar"><button className="primary" onClick={() => openEntityModal('grade')}>+ Lançar nota</button></div>}<Table headers={['Aluno','Disciplina','Período','Nota','Situação']} rows={rows.map(g => <tr key={g.id}><td>{g.student}</td><td>{g.subject}</td><td>{g.term}</td><td>{g.grade.toFixed(1)}</td><td><span className={`badge ${g.grade < 6 ? 'warn' : ''}`}>{g.grade >= 6 ? 'Atingida' : 'Atenção'}</span></td></tr>)} /></div></>; }
    if (page === 'frequencia' || page === 'chamada') { const rows = db.attendance.filter(a => role !== 'aluno' || a.student === 'Ana Silva'); return <>{head(role === 'aluno' ? 'Minha frequência' : 'Registro de frequência','Acompanhamento de presença nas aulas.')}<div className="card">{role !== 'aluno' && <div className="toolbar"><button className="primary" onClick={() => openEntityModal('attendance')}>+ Registrar chamada</button></div>}<Table headers={['Aluno','Disciplina','Data','Situação']} rows={rows.map(a => <tr key={a.id}><td>{a.student}</td><td>{a.subject}</td><td>{a.date}</td><td><span className={`badge ${a.status === 'Ausente' ? 'warn' : ''}`}>{a.status}</span></td></tr>)} /></div></>; }
    if (page === 'tarefas') return <>{head(role === 'aluno' ? 'Minhas atividades' : 'Atividades e trabalhos','Acompanhe atividades e prazos.')}<div className="card">{role !== 'aluno' && <div className="toolbar"><button className="primary" onClick={() => openEntityModal('task')}>+ Publicar atividade</button></div>}<Table headers={['Atividade','Disciplina','Turma','Entrega']} rows={db.tasks.map(t => <tr key={t.id}><td>{t.title}</td><td>{t.subject}</td><td>{t.class}</td><td>{t.due}</td></tr>)} /></div></>;
    if (page === 'avisos') return <>{head('Comunicados','Avisos e informações da comunidade escolar.')}<div className="card">{role === 'admin' && <div className="toolbar"><button className="primary" onClick={() => openEntityModal('notice')}>+ Novo comunicado</button></div>} {db.notices.map(n => <div className="item" key={n.id}><b>{n.title}</b><small>{n.date} • {n.body}</small></div>)}</div></>;
    if (page === 'suporte') return <Support head={head} />;
    if (page === 'calendario') return <>{head('Calendário escolar','Datas acadêmicas e prazos importantes.')}<div className="card"><h3>Novembro de 2026</h3>{['24/11 — Período de avaliações','28/11 — Entrega de atividade','04/12 — Reunião pedagógica'].map(x => <div className="item" key={x}>{x}</div>)}</div></>;
    if (page === 'perfil') return <>{head('Meu perfil','Informações do usuário conectado.')}<div className="card"><h3>{names[role]}</h3><div className="item">Perfil de acesso<small>{role}</small></div><div className="item">Ambiente<small>Demonstração local</small></div><div className="hint">Em uma implantação real, os dados do perfil serão carregados após a autenticação.</div></div></>;
    return <>{head('Área não disponível','Este recurso não faz parte do seu perfil de acesso.')}</>;
  }

  return <>
    <section id="app"><header className="top"><div className="top-left"><div className="mark">▦</div><span>Nexo Escolar</span></div><div className="top-right"><div className="avatar">{role[0].toUpperCase()}</div><span className="who">{current.name}</span><button className="logout" onClick={logout}>Sair ↗</button></div></header>
      <div className="layout"><aside className={menuOpen ? 'menu-open' : ''}><div className="side-label">NAVEGAÇÃO</div><nav id="nav">{menus[role].map(item => <button key={item[0]} className={`nav ${page === item[0] ? 'active' : ''}`} onClick={() => { setPage(item[0]); setMenuOpen(false); }}><span>{item[1]}</span>{item[2]}</button>)}</nav></aside><main id="main" className="main">{pageContent()}</main></div>
    </section>
    {modal && modal.type !== 'register' && <Modal title={modal.title} onClose={() => setModal(null)}><form onSubmit={submitEntity} className={modal.names.length > 2 ? 'form-grid' : undefined}>
      {modal.names.map((name,i) => modal.types[i] === 'textarea'
        ? <div className="field wide" key={name}><label>{modal.labels[i]}</label><textarea name={name} rows="4" required /></div>
        : <Field key={name} label={modal.labels[i]} name={name} type={modal.types[i]} />)}
      <div className="wide actions"><button className="primary" type="submit">{modal.type === 'notice' ? 'Publicar comunicado' : 'Salvar'}</button></div>
    </form></Modal>}
  </>;
}

function Support({ head }) {
  const [query, setQuery] = useState('');
  const filtered = faqs.filter(([q,a]) => `${q} ${a}`.toLowerCase().includes(query.toLowerCase()));
  return <>{head('Central de suporte','Encontre respostas para as dúvidas mais comuns.')}<div className="card support-card"><div className="field"><label htmlFor="supportSearch">Buscar uma dúvida</label><input className="support-search" id="supportSearch" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ex.: senha, notas, cadastro" /></div>
    <div className="faq-list">{filtered.map(([q,a]) => <details className="faq-item" key={q}><summary>{q}</summary><div className="faq-answer">{a}</div></details>)}</div>{filtered.length === 0 && <div className="empty">Nenhuma dúvida encontrada. Tente buscar por outro termo.</div>}
    <div className="hint support-contact"><b>Precisa de ajuda com dados oficiais?</b><br />Procure a secretaria ou o administrador da sua escola. Este protótipo não envia chamados.</div></div></>;
}

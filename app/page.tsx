const navigation = [
  ["Início", "#inicio"],
  ["Notícias", "#noticias"],
  ["Calendário", "#calendario"],
  ["Projetos", "#projetos"],
  ["Competições", "#competicoes"],
  ["Vídeos", "#videos"],
  ["Institucional", "#institucional"],
];

const fallbackProjects = [
  {
    title: "Academia da Saúde",
    description: "Atividades físicas orientadas e promoção da saúde.",
    target_audience: "Adultos e idosos",
  },
  {
    title: "Basquete",
    description: "Iniciação esportiva e atividades para crianças e jovens.",
    target_audience: "Crianças e jovens",
  },
  {
    title: "Futebol",
    description: "Atividades e formação esportiva nos bairros.",
    target_audience: "Crianças e jovens",
  },
  {
    title: "Vôlei",
    description: "Iniciação e prática orientada da modalidade.",
    target_audience: "Jovens",
  },
  {
    title: "Corridas em Paudalho",
    description: "Espaço para divulgar grupos e movimentos de corrida.",
    target_audience: "Todas as idades",
  },
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return <div className="empty-state">{children}</div>;
}

export default async function HomePage() {
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();

  const [newsResult, eventsResult, projectsResult, competitionsResult] = supabase
    ? await Promise.all([
        supabase.from("news").select("id,title,summary,slug,published_at").eq("status", "published").order("published_at", { ascending: false }).limit(3),
        supabase.from("events").select("id,title,description,location,start_at,slug").eq("status", "published").order("start_at", { ascending: true }).limit(3),
        supabase.from("sports_projects").select("id,title,description,target_audience,slug").eq("status", "published").order("created_at", { ascending: false }).limit(6),
        supabase.from("competitions").select("id,title,description,location,starts_at,slug").eq("status", "published").order("starts_at", { ascending: true }).limit(3),
      ])
    : [null, null, null, null];

  const newsItems = newsResult?.data ?? [];
  const eventItems = eventsResult?.data ?? [];
  const projectItems = projectsResult?.data?.length
    ? projectsResult.data
    : fallbackProjects.map((project, index) => ({ ...project, id: String(index) }));
  const competitionItems = competitionsResult?.data ?? [];
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Prefeitura Municipal de Paudalho · Pernambuco</span>
          <span>Esporte, saúde e cidadania</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="Secretaria de Esportes de Paudalho - início">
            <span className="brand-mark" aria-hidden="true">EP</span>
            <span className="brand-copy">
              <strong>Secretaria de Esportes</strong>
              <small>PAUDALHO · PE</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map(([label, href]) => (
              <a href={href} key={href}>{label}</a>
            ))}
          </nav>
          <div className="header-actions"><a className="header-contact" href="#contato">Contato</a><a className="header-contact" href="/login">Área administrativa</a></div>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-pattern" aria-hidden="true" />
          <div className="container hero-content">
            <span className="hero-label">Secretaria Municipal de Esportes</span>
            <h1>Esporte e saúde para o povo de Paudalho</h1>
            <p>
              Um espaço para conhecer os projetos, acompanhar as ações e ficar
              por dentro dos eventos e das oportunidades esportivas do nosso município.
            </p>
            <div className="hero-actions">
              <a className="button button-red" href="#projetos">Conheça os projetos</a>
              <a className="button button-outline" href="#calendario">Ver calendário</a>
            </div>
            <div className="hero-note">
              <span className="hero-dot" />
              Informação e esporte para toda a população
            </div>
          </div>
        </section>

        <section className="quick-links" aria-label="Acesso rápido">
          <div className="container quick-grid">
            <a href="#noticias"><span className="quick-icon">▤</span><span><strong>Notícias</strong><small>Ações e novidades</small></span><b>→</b></a>
            <a href="#calendario"><span className="quick-icon">▦</span><span><strong>Calendário</strong><small>Agenda esportiva</small></span><b>→</b></a>
            <a href="#competicoes"><span className="quick-icon">♜</span><span><strong>Competições</strong><small>Campeonatos</small></span><b>→</b></a>
            <a href="#projetos"><span className="quick-icon">◎</span><span><strong>Projetos</strong><small>Esporte nos bairros</small></span><b>→</b></a>
          </div>
        </section>

        <section className="section" id="noticias">
          <div className="container">
            <SectionTitle
              eyebrow="Fique por dentro"
              title="Notícias e movimentações"
              description="Acompanhe as ações, atividades e novidades da Secretaria de Esportes."
            />
            {newsItems.length ? (
              <div className="project-grid">
                {newsItems.map((item) => (
                  <article className="project-card" key={item.id}>
                    <div className="project-symbol" aria-hidden="true">▤</div>
                    <div className="project-body">
                      <span className="project-tag">Notícia</span>
                      <h3>{item.title}</h3>
                      <p>{item.summary ?? "Acompanhe esta publicação da Secretaria."}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : <EmptyState>As notícias serão exibidas aqui assim que forem cadastradas no portal.</EmptyState>}
          </div>
        </section>

        <section className="section section-muted" id="calendario">
          <div className="container">
            <SectionTitle
              eyebrow="Programe-se"
              title="Calendário esportivo"
              description="Consulte os próximos eventos e atividades esportivas de Paudalho."
            />
            {eventItems.length ? (
              <div className="project-grid">
                {eventItems.map((item) => (
                  <article className="project-card" key={item.id}>
                    <div className="project-symbol" aria-hidden="true">▦</div>
                    <div className="project-body">
                      <span className="project-tag">Evento</span>
                      <h3>{item.title}</h3>
                      <p>{item.description ?? "Evento esportivo em Paudalho."}</p>
                      {item.location ? <small>Local: {item.location}</small> : null}
                    </div>
                  </article>
                ))}
              </div>
            ) : <EmptyState>Não há eventos publicados no momento. Volte em breve para conferir a agenda.</EmptyState>}
          </div>
        </section>

        <section className="section" id="projetos">
          <div className="container">
            <SectionTitle
              eyebrow="Esporte para todos"
              title="Projetos esportivos"
              description="Conheça as modalidades e iniciativas esportivas divulgadas pela Secretaria."
            />
            <div className="project-grid">
              {projectItems.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div className={`project-symbol symbol-${index + 1}`} aria-hidden="true">
                    {["✚", "◉", "⚽", "↗", "⌁"][index]}
                  </div>
                  <div className="project-body">
                    <span className="project-tag">Projeto esportivo</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <small>Público: {project.target_audience}</small>
                  </div>
                </article>
              ))}
            </div>
            <p className="content-note">
              Locais, horários, contatos e informações de inscrição serão atualizados pela equipe responsável.
            </p>
          </div>
        </section>

        <section className="section section-dark" id="competicoes">
          <div className="container split-section">
            <div>
              <span className="eyebrow eyebrow-light">Esporte em movimento</span>
              <h2>Competições esportivas</h2>
              <p>Informações sobre campeonatos, regulamentos, resultados e inscrições serão reunidas nesta área.</p>
            </div>
            <div className="dark-panel">
              <span className="panel-icon">♜</span>
              <strong>Competições de Paudalho</strong>
              <p>Em breve, informações das competições e acesso ao sistema Copa Fácil.</p>
              {competitionItems.length ? (
                <ul className="competition-list">
                  {competitionItems.map((item) => <li key={item.id}><strong>{item.title}</strong>{item.location ? <span> · {item.location}</span> : null}</li>)}
                </ul>
              ) : <span className="coming-soon">Conteúdo em preparação</span>}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="videos">
          <div className="container">
            <SectionTitle
              eyebrow="Imagens e histórias"
              title="Vídeos e entrevistas"
              description="Registros das atividades, entrevistas e publicações das redes oficiais."
            />
            <EmptyState>Os vídeos e links das publicações oficiais serão adicionados aqui.</EmptyState>
          </div>
        </section>

        <section className="section" id="institucional">
          <div className="container institutional">
            <div>
              <span className="eyebrow">Conheça a Secretaria</span>
              <h2>Esporte em todos os bairros</h2>
              <p>
                Este é o canal institucional para divulgar as políticas, projetos,
                atividades e ações esportivas realizadas em Paudalho.
              </p>
            </div>
            <div className="institutional-stamp">
              <span>PAUDALHO</span>
              <strong>PE</strong>
              <small>Pernambuco</small>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contato">
        <div className="container footer-grid">
          <div>
            <strong className="footer-brand">Secretaria de Esportes</strong>
            <p>Prefeitura Municipal de Paudalho · Pernambuco</p>
            <small>Esporte para todas as idades.</small>
          </div>
          <div>
            <strong>Acesso rápido</strong>
            <a href="#projetos">Projetos</a>
            <a href="#noticias">Notícias</a>
            <a href="#calendario">Calendário</a>
          </div>
          <div>
            <strong>Contato institucional</strong>
            <p>Endereço, telefone, atendimento e redes sociais serão informados pela Secretaria.</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Secretaria Municipal de Esportes de Paudalho.</span>
          <span>Portal institucional</span>
        </div>
      </footer>
    </>
  );
}
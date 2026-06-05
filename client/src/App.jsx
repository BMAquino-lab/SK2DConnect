import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Facebook,
  Mail,
  MapPin,
  Search,
  Send,
} from 'lucide-react';
import logo from './assets/sk2d-logo.png';
import { disclosureDocuments, featuredProjects, impactProjects } from './data/projects.js';

const navItems = [
  { label: 'Home', href: '/#home', route: 'home' },
  { label: 'Services', href: '/#services', route: 'home' },
  { label: 'About', href: '/#about', route: 'home' },
  { label: 'Participate', href: '/#participate', route: 'home' },
  { label: 'Relations', href: '/#relations', route: 'home' },
  { label: 'Transparency', href: '/transparency', route: 'transparency' },
];

function getRouteFromPathname(pathname) {
  return pathname === '/transparency' ? 'transparency' : 'home';
}

function useRoute() {
  const [route, setRoute] = React.useState(() => getRouteFromPathname(window.location.pathname));

  const navigate = React.useCallback((href, options = {}) => {
    const url = new URL(href, window.location.origin);
    const method = options.replace ? 'replaceState' : 'pushState';

    window.history[method]({}, '', `${url.pathname}${url.hash}`);
    setRoute(getRouteFromPathname(url.pathname));

    window.setTimeout(() => {
      if (url.hash && url.pathname === '/') {
        document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 0);
  }, []);

  React.useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromPathname(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return { navigate, route };
}

function useScrollAtmosphere() {
  React.useEffect(() => {
    let animationFrame = 0;

    const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);

    const updateAtmosphere = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? clamp(window.scrollY / scrollableHeight) : 0;
      const eased = progress * progress * (3 - 2 * progress);
      const root = document.documentElement;

      root.style.setProperty('--scroll-progress', progress.toFixed(3));
      root.style.setProperty('--nav-bg-alpha', (0.08 + eased * 0.48).toFixed(3));
      root.style.setProperty('--nav-sheen-alpha', (0.01 + eased * 0.12).toFixed(3));
      root.style.setProperty('--nav-border-alpha', (0.12 + eased * 0.22).toFixed(3));
      root.style.setProperty('--nav-blur', `${(4 + eased * 24).toFixed(1)}px`);
      root.style.setProperty('--nav-shadow-alpha', (0.01 + eased * 0.14).toFixed(3));
      root.style.setProperty('--nav-saturation', (1.04 + eased * 0.28).toFixed(3));
      root.style.setProperty('--bg-cyan-x', `${(10 + eased * 58).toFixed(1)}%`);
      root.style.setProperty('--bg-cyan-y', `${(10 + progress * 28).toFixed(1)}%`);
      root.style.setProperty('--bg-red-x', `${(88 - eased * 45).toFixed(1)}%`);
      root.style.setProperty('--bg-red-y', `${(35 + progress * 42).toFixed(1)}%`);
      root.style.setProperty('--bg-yellow-x', `${(28 + eased * 38).toFixed(1)}%`);
      root.style.setProperty('--bg-yellow-y', `${(18 + progress * 62).toFixed(1)}%`);
      root.style.setProperty('--cyan-alpha', (0.04 + eased * 0.2).toFixed(3));
      root.style.setProperty('--red-alpha', (0.03 + eased * 0.16).toFixed(3));
      root.style.setProperty('--yellow-alpha', (0.02 + eased * 0.18).toFixed(3));
      root.style.setProperty('--atmosphere-opacity', (0.05 + eased * 0.38).toFixed(3));
      root.style.setProperty('--atmosphere-wash-opacity', (0.1 + eased * 0.52).toFixed(3));
      root.style.setProperty('--section-glow-alpha', (0.015 + eased * 0.14).toFixed(3));
    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(updateAtmosphere);
    };

    updateAtmosphere();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('hashchange', requestUpdate);
    window.setTimeout(requestUpdate, 0);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      window.removeEventListener('hashchange', requestUpdate);
    };
  }, []);
}

function Navbar({ currentRoute, navigate }) {
  return (
    <header className="site-header">
      <a
        className="brand"
        href="/#home"
        aria-label="SK2D Connect home"
        onClick={(event) => {
          event.preventDefault();
          navigate('/#home');
        }}
      >
        <img src={logo} alt="SK2D Connect logo" />
      </a>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            className={
              item.route === 'transparency'
                ? currentRoute === 'transparency'
                  ? 'active'
                  : ''
                : currentRoute === 'home' && item.label === 'Home'
                  ? 'active'
                  : ''
            }
            href={item.href}
            key={item.label}
            onClick={(event) => {
              event.preventDefault();
              navigate(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <button className="icon-button" type="button" aria-label="Search">
        <Search size={22} strokeWidth={1.5} />
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <p className="eyebrow">Barangay II-D, San Pablo City</p>
        <h1>SK2D CONNECT</h1>
        <p>
          A youth governance hub for clear updates, real projects, and fast access to SK
          services for Barangay II-D.
        </p>
      </div>
    </section>
  );
}

function FeaturedCarousel() {
  const [activeIndex, setActiveIndex] = React.useState(1);
  const [dragOffset, setDragOffset] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const carouselRef = React.useRef(null);
  const dragStartX = React.useRef(0);
  const didDrag = React.useRef(false);
  const pressedPosition = React.useRef(0);
  const suppressClick = React.useRef(false);
  const totalProjects = featuredProjects.length;

  const moveCarousel = (direction) => {
    setActiveIndex((currentIndex) => (currentIndex + direction + totalProjects) % totalProjects);
  };

  const setSlide = (index) => {
    setActiveIndex(index);
  };

  const getRelativePosition = (index) => {
    let position = index - activeIndex;

    if (position > totalProjects / 2) {
      position -= totalProjects;
    }

    if (position < -totalProjects / 2) {
      position += totalProjects;
    }

    return position;
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    const pressedCard = event.target.closest('.feature-card');

    carouselRef.current?.setPointerCapture(event.pointerId);
    dragStartX.current = event.clientX;
    didDrag.current = false;
    pressedPosition.current = Number(pressedCard?.dataset.position || 0);
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) {
      return;
    }

    const offset = event.clientX - dragStartX.current;

    if (Math.abs(offset) > 6) {
      didDrag.current = true;
    }

    setDragOffset(offset);
  };

  const finishDrag = () => {
    if (!isDragging) {
      return;
    }

    const width = carouselRef.current?.offsetWidth || 1;
    const threshold = Math.min(150, width * 0.18);
    const shouldMoveByDrag = Math.abs(dragOffset) > threshold;
    const shouldMoveBySideClick = !didDrag.current && pressedPosition.current !== 0;

    if (shouldMoveByDrag || shouldMoveBySideClick) {
      const direction = shouldMoveByDrag
        ? dragOffset > 0
          ? -1
          : 1
        : pressedPosition.current > 0
          ? 1
          : -1;

      moveCarousel(direction);
      suppressClick.current = true;
    }

    setDragOffset(0);
    setIsDragging(false);
    pressedPosition.current = 0;
    window.setTimeout(() => {
      didDrag.current = false;
      suppressClick.current = false;
    }, 0);
  };

  const handleCardClick = (position) => {
    if (didDrag.current || suppressClick.current || position === 0) {
      return;
    }

    moveCarousel(position > 0 ? 1 : -1);
  };

  return (
    <section className="section intro-flow" aria-labelledby="governance-title">
      <h2 id="governance-title">CLEAR GOVERNANCE.</h2>
      <h3>
        Anong <span>Ganap?</span>
      </h3>
      <div className={`carousel-shell ${isDragging ? 'is-dragging' : ''}`}>
        <button
          className="carousel-arrow carousel-arrow-left"
          type="button"
          aria-label="Previous featured post"
          onClick={() => moveCarousel(-1)}
        >
          <ChevronLeft size={34} strokeWidth={1.7} />
        </button>
        <div
          className="featured-track"
          ref={carouselRef}
          aria-label="Featured SK events"
          aria-live="polite"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          {featuredProjects.map((project, index) => {
            const position = getRelativePosition(index);
            const positionClass =
              position === 0 ? 'is-active' : Math.abs(position) === 1 ? 'is-side' : 'is-hidden';
            const directionClass =
              position < 0 ? 'is-left' : position > 0 ? 'is-right' : 'is-center';

            return (
            <button
              className={`feature-card ${positionClass} ${directionClass}`}
              key={project.title}
              type="button"
              aria-label={position === 0 ? `${project.title} selected` : `Show ${project.title}`}
              aria-hidden={Math.abs(position) > 1}
              data-position={position}
              onClick={() => handleCardClick(position)}
              onDragStart={(event) => event.preventDefault()}
              style={{
                '--slot': position,
                '--drag-offset': `${dragOffset}px`,
                '--tone': project.tone,
              }}
            >
              <div className="project-art">
                <span>{project.badge}</span>
              </div>
              <strong>{project.title}</strong>
            </button>
            );
          })}
        </div>
        <button
          className="carousel-arrow carousel-arrow-right"
          type="button"
          aria-label="Next featured post"
          onClick={() => moveCarousel(1)}
        >
          <ChevronRight size={34} strokeWidth={1.7} />
        </button>
      </div>
      <div className="carousel-dots" aria-label="Choose featured post">
        {featuredProjects.map((project, index) => (
          <button
            className={index === activeIndex ? 'selected' : ''}
            key={project.title}
            type="button"
            aria-label={`Show ${project.title}`}
            onClick={() => setSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectGrid({ onOpenProjects }) {
  return (
    <section className="section impact-section" id="services" aria-labelledby="impact-title">
      <h2>REAL IMPACT.</h2>
      <h3 id="impact-title">
        Anong <span>Gawa?</span>
      </h3>
      <div className="project-grid">
        {impactProjects.map((project) => (
          <article className="project-card" key={project.title} tabIndex={0}>
            <div className="project-photo" style={{ '--tone': project.tone }}>
              <span>{project.badge}</span>
            </div>
            <div className="project-overlay">
              <p>{project.category}</p>
              <h4>{project.title}</h4>
              <span>{project.description}</span>
            </div>
          </article>
        ))}
      </div>
      <a className="text-link" href="/transparency" onClick={onOpenProjects}>
        See all projects <ArrowRight size={17} />
      </a>
    </section>
  );
}

function MiniProjectTile({ project }) {
  return (
    <div className="mini-tile" style={{ '--tone': project.tone }}>
      <span>{project.badge}</span>
    </div>
  );
}

function MiniDisclosureTile({ document }) {
  return (
    <div className="mini-doc">
      <FileText size={28} strokeWidth={1.7} />
      <span>{document.type}</span>
    </div>
  );
}

function ProjectListView({ onBack, onSelectProject }) {
  const allTags = React.useMemo(
    () => Array.from(new Set(impactProjects.flatMap((project) => project.tags))),
    [],
  );
  const [activeTag, setActiveTag] = React.useState('All');
  const filteredProjects =
    activeTag === 'All'
      ? impactProjects
      : impactProjects.filter((project) => project.tags.includes(activeTag));

  return (
    <div className="project-board-shell">
      <button className="back-button compact-back" type="button" onClick={onBack} aria-label="Back">
        <ArrowLeft size={24} strokeWidth={2.2} />
      </button>
      <h3 className="board-caption">PROJECTS</h3>
      <div className="filter-bar" aria-label="Filter projects by tag">
        {['All', ...allTags].map((tag) => (
          <button
            className={tag === activeTag ? 'is-active' : ''}
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="project-list-frame">
        {filteredProjects.map((project) => (
          <button
            className="project-row"
            key={project.title}
            type="button"
            onClick={() => onSelectProject(project)}
          >
            <div className="project-row-art" style={{ '--tone': project.tone }}>
              <span>{project.badge}</span>
            </div>
            <div className="project-row-copy">
              <h4>{project.title}</h4>
              <p>{project.details}</p>
              <span>Date Published: {project.datePublished}</span>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <small key={tag}>{tag}</small>
                ))}
              </div>
            </div>
          </button>
        ))}
        {filteredProjects.length === 0 && (
          <div className="empty-state">No projects match this tag yet.</div>
        )}
      </div>
    </div>
  );
}

function ProjectDetailView({ project, onBack }) {
  return (
    <div className="detail-view">
      <button className="back-button" type="button" onClick={onBack} aria-label="Back to projects">
        <ArrowLeft size={38} strokeWidth={2.2} />
      </button>
      <div className="detail-hero" style={{ '--tone': project.tone }}>
        <span>{project.badge}</span>
      </div>
      <div className="detail-copy">
        <p>{project.category}</p>
        <h3>{project.title}</h3>
        <blockquote>{project.details}</blockquote>
        <span>Date Published: {project.datePublished}</span>
      </div>
    </div>
  );
}

function DisclosureBoardView({ selectedDocument, onBack, onSelectDocument }) {
  const activeDocument = selectedDocument || disclosureDocuments[0];

  return (
    <div className="disclosure-view">
      <button className="back-button compact-back" type="button" onClick={onBack} aria-label="Back">
        <ArrowLeft size={24} strokeWidth={2.2} />
      </button>
      <h3 className="board-caption">FULL DISCLOSURE BOARD</h3>
      <div className="disclosure-list">
        {disclosureDocuments.map((document) => (
          <button
            className={`document-card ${document.title === activeDocument.title ? 'is-selected' : ''}`}
            key={document.title}
            type="button"
            onClick={() => onSelectDocument(document)}
          >
            <FileText size={26} strokeWidth={1.8} />
            <strong>{document.title}</strong>
            <span>{document.type}</span>
          </button>
        ))}
      </div>
      <div className="document-preview">
        {activeDocument.embedUrl ? (
          <iframe src={activeDocument.embedUrl} title={activeDocument.title} />
        ) : (
          <div className="embed-placeholder">
            <FileText size={46} strokeWidth={1.5} />
            <h4>{activeDocument.title}</h4>
            <p>{activeDocument.description}</p>
            <span>Add a public Google Docs preview link or PDF URL to embed it here.</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectsWorkspace({
  view,
  selectedProject,
  selectedDocument,
  onOpenProjectList,
  onOpenDisclosure,
  onBackOverview,
  onSelectProject,
  onSelectDocument,
}) {
  return (
    <section className="section projects-workspace" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className="sr-only">
        Projects and Full Disclosure Board
      </h2>
      {view === 'overview' && (
        <div className="workspace-overview">
          <button className="workspace-panel" type="button" onClick={onOpenProjectList}>
            <div className="workspace-grid project-mini-grid">
              {impactProjects.slice(0, 6).map((project) => (
                <MiniProjectTile project={project} key={project.title} />
              ))}
              {Array.from({ length: Math.max(0, 6 - impactProjects.length) }).map((_, index) => (
                <div className="mini-placeholder" key={`project-placeholder-${index}`} />
              ))}
            </div>
            <h3>PROJECTS</h3>
          </button>
          <button className="workspace-panel" type="button" onClick={onOpenDisclosure}>
            <div className="workspace-grid disclosure-mini-grid">
              {disclosureDocuments.slice(0, 6).map((document) => (
                <MiniDisclosureTile document={document} key={document.title} />
              ))}
            </div>
            <h3>FULL DISCLOSURE BOARD</h3>
          </button>
        </div>
      )}
      {view === 'list' && (
        <ProjectListView onBack={onBackOverview} onSelectProject={onSelectProject} />
      )}
      {view === 'detail' && selectedProject && (
        <ProjectDetailView project={selectedProject} onBack={onOpenProjectList} />
      )}
      {view === 'disclosure' && (
        <DisclosureBoardView
          selectedDocument={selectedDocument}
          onBack={onBackOverview}
          onSelectDocument={onSelectDocument}
        />
      )}
    </section>
  );
}

function HomePage({ onOpenProjects }) {
  return (
    <>
      <Hero />
      <FeaturedCarousel />
      <ProjectGrid onOpenProjects={onOpenProjects} />
      <section className="section youth-section" id="relations">
        <h2>CONNECTED YOUTH.</h2>
      </section>
      <ContactSection />
    </>
  );
}

function TransparencyPage({
  view,
  selectedProject,
  selectedDocument,
  onOpenProjectList,
  onOpenDisclosure,
  onBackOverview,
  onSelectProject,
  onSelectDocument,
}) {
  return (
    <ProjectsWorkspace
      view={view}
      selectedProject={selectedProject}
      selectedDocument={selectedDocument}
      onOpenProjectList={onOpenProjectList}
      onOpenDisclosure={onOpenDisclosure}
      onBackOverview={onBackOverview}
      onSelectProject={onSelectProject}
      onSelectDocument={onSelectDocument}
    />
  );
}

function ContactInfo({ icon: Icon, title, children }) {
  return (
    <article className="contact-info">
      <Icon size={23} />
      <div>
        <h4>{title}</h4>
        {children}
      </div>
    </article>
  );
}

function ContactSection() {
  return (
    <section className="section contact-section" id="participate" aria-labelledby="contact-title">
      <h3 id="contact-title">
        Anong <span>Gusto?</span>
      </h3>
      <div className="contact-layout">
        <div className="contact-list">
          <ContactInfo icon={Mail} title="Email">
            <a href="mailto:sangguniangkabataan.iid@gmail.com">sangguniangkabataan.iid@gmail.com</a>
          </ContactInfo>
          <ContactInfo icon={Facebook} title="Facebook page">
            <a href="https://www.facebook.com/sk2dspc">facebook.com/sk2dspc</a>
          </ContactInfo>
          <ContactInfo icon={MapPin} title="Location">
            <p>Balverde Street, Brgy. II-D, San Pablo City, Laguna.</p>
          </ContactInfo>
        </div>
        <form className="message-form" onSubmit={(event) => event.preventDefault()}>
          <input type="text" name="name" placeholder="Your Name" aria-label="Your name" />
          <input type="tel" name="number" placeholder="Number" aria-label="Phone number" />
          <input type="email" name="email" placeholder="Email" aria-label="Email" />
          <input type="text" name="subject" placeholder="Subject" aria-label="Subject" />
          <textarea name="message" placeholder="Suggestion" aria-label="Suggestion" />
          <button type="submit">
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  useScrollAtmosphere();
  const { navigate, route } = useRoute();
  const [projectWorkspaceView, setProjectWorkspaceView] = React.useState('overview');
  const [selectedProject, setSelectedProject] = React.useState(null);
  const [selectedDocument, setSelectedDocument] = React.useState(disclosureDocuments[0]);

  const showProjectWorkspaceOverview = React.useCallback(() => {
    setProjectWorkspaceView('overview');
    setSelectedProject(null);
  }, []);

  const openProjectList = () => {
    setProjectWorkspaceView('list');
    setSelectedProject(null);
  };

  const openDisclosureBoard = () => {
    setProjectWorkspaceView('disclosure');
  };

  const openProjectWorkspaceRoute = React.useCallback(
    (event, options = {}) => {
      event?.preventDefault();
      showProjectWorkspaceOverview();
      navigate('/transparency', options);
    },
    [navigate, showProjectWorkspaceOverview],
  );

  React.useEffect(() => {
    if (window.location.pathname === '/' && window.location.hash === '#projects') {
      openProjectWorkspaceRoute(null, { replace: true });
    }
  }, [openProjectWorkspaceRoute]);

  return (
    <>
      <Navbar currentRoute={route} navigate={navigate} />
      <main>
        {route === 'transparency' ? (
          <TransparencyPage
            view={projectWorkspaceView}
            selectedProject={selectedProject}
            selectedDocument={selectedDocument}
            onOpenProjectList={openProjectList}
            onOpenDisclosure={openDisclosureBoard}
            onBackOverview={showProjectWorkspaceOverview}
            onSelectProject={(project) => {
              setSelectedProject(project);
              setProjectWorkspaceView('detail');
            }}
            onSelectDocument={setSelectedDocument}
          />
        ) : (
          <HomePage onOpenProjects={openProjectWorkspaceRoute} />
        )}
      </main>
    </>
  );
}

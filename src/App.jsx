import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectsPage from './components/ProjectsPage';
import Focus from './components/Focus';
import Journey from './components/Journey';
import Learning from './components/Learning';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'journey', 'contact'];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('rk-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [view, setView] = useState(() =>
    window.location.hash === '#/projects' ? 'projects' : 'home'
  );
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('rk-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/projects') {
        setView('projects');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setView('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (view !== 'home') {
      setActiveSection('projects');
      return undefined;
    }

    const observers = [];
    const visibleRatios = {};

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios[entry.target.id] = entry.isIntersecting
            ? entry.intersectionRatio
            : 0;
        });

        let bestId = 'home';
        let bestRatio = -1;
        for (const id of SECTION_IDS) {
          const ratio = visibleRatios[id] ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestRatio > 0) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    return () => {
      observers.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [view]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openProjectsPage = () => {
    if (window.location.hash !== '#/projects') {
      window.location.hash = '#/projects';
    }
    setView('projects');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToSection = (sectionId = 'home') => {
    const targetHash = `#${sectionId}`;
    if (view !== 'home') {
      setView('home');
      window.location.hash = targetHash;
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[var(--accent-lime)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--accent-lime-contrast)]"
        >
          Skip to main content
        </a>

        <CustomCursor />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
          onNavigateSection={navigateToSection}
        />

        <main id="main-content">
          {view === 'projects' ? (
            <ProjectsPage onBack={() => navigateToSection('projects')} />
          ) : (
            <>
              <Hero />
              <About />
              <Skills />
              <Projects onViewAll={openProjectsPage} />
              <Focus />
              <Journey />
              <Learning />
              <Contact />
            </>
          )}
        </main>

        <Footer onNavigateHome={() => navigateToSection('home')} />
      </div>
    </MotionConfig>
  );
}

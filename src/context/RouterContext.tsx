import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { RoutePath } from '../types/content';
import {
  RouterContext,
  type ParsedRoute,
  type RouterContextValue,
} from './useRouter';

const VALID_BASE_PATHS: RoutePath[] = [
  '/',
  '/lab',
  '/tools',
  '/silicon',
  '/bio-ai',
  '/aether-x',
  '/aerion',
  '/explorer',
  '/research',
  '/about',
];

const BASE_PREFIX = import.meta.env.BASE_URL.replace(/\/+$/, '');

function stripBasePrefix(pathname: string): string {
  if (BASE_PREFIX && pathname.startsWith(BASE_PREFIX)) {
    return pathname.slice(BASE_PREFIX.length) || '/';
  }
  return pathname || '/';
}

function parseRoutePath(rawPath: string): ParsedRoute {
  const clean = stripBasePrefix(rawPath).replace(/\/+$/, '') || '/';
  const segments = clean.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { basePath: '/', slug: null, fullPath: '/' };
  }

  const candidateBase = `/${segments[0]}` as RoutePath;
  if (VALID_BASE_PATHS.includes(candidateBase)) {
    return {
      basePath: candidateBase,
      slug: segments[1] ?? null,
      fullPath: segments[1] ? `${candidateBase}/${segments[1]}` : candidateBase,
    };
  }

  return { basePath: '/', slug: null, fullPath: '/' };
}

function getInitialPath(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    return window.location.hash.slice(1);
  }
  return stripBasePrefix(window.location.pathname || '/');
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [fullPath, setFullPath] = useState<string>(getInitialPath);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProjectModalSlug, setActiveProjectModalSlug] = useState<string | null>(null);
  const [activeToolModalSlug, setActiveToolModalSlug] = useState<string | null>(null);
  const [axiomOpen, setAxiomOpen] = useState(false);
  const [axiomInitialPrompt, setAxiomInitialPrompt] = useState('');

  const openAxiom = useCallback((prompt = '') => {
    setSearchOpen(false);
    setMobileMenuOpen(false);
    setActiveProjectModalSlug(null);
    setActiveToolModalSlug(null);
    setAxiomInitialPrompt(prompt);
    setAxiomOpen(true);
  }, []);

  const closeAxiom = useCallback(() => {
    setAxiomOpen(false);
  }, []);

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('/') ? to : `/${to}`;
    const browserTarget = `${BASE_PREFIX}${normalized}` || '/';
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setActiveProjectModalSlug(null);
    setActiveToolModalSlug(null);
    setAxiomOpen(false);

    if (typeof window !== 'undefined') {
      try {
        if (window.location.protocol !== 'file:') {
          window.history.pushState({}, '', browserTarget);
        } else {
          window.location.hash = `#${normalized}`;
        }
      } catch {
        window.location.hash = `#${normalized}`;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setFullPath(normalized);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setFullPath(getInitialPath());
      setMobileMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setAxiomOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (
        event.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(
          (event.target as HTMLElement | null)?.tagName ?? '',
        )
      ) {
        event.preventDefault();
        setAxiomOpen(false);
        setSearchOpen(true);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setActiveProjectModalSlug(null);
        setActiveToolModalSlug(null);
        setAxiomOpen(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Dynamically update document title per page and detail view for SEO and polish
  const route = useMemo(() => parseRoutePath(fullPath), [fullPath]);

  useEffect(() => {
    const titleMap: Record<RoutePath, string> = {
      '/': 'NEXORA — Explore. Engineer. Evolve.',
      '/lab': 'AI Lab — NEXORA',
      '/tools': 'AI Tools — NEXORA',
      '/silicon': 'Silicon Universe (3D GPU Lab) — NEXORA',
      '/bio-ai': 'Use of AI in Biology (HELIX Lab) — NEXORA',
      '/aether-x': 'AETHER-X Modular Design Studio — NEXORA',
      '/aerion': 'PROJECT AERION (3D Turbofan Lab) — NEXORA',
      '/explorer': 'Tech Explorer — NEXORA',
      '/research': 'Research Archive — NEXORA',
      '/about': 'About — NEXORA',
    };
    if (route.slug) {
      const formattedSlug = route.slug
        .split('-')
        .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
        .join(' ');
      document.title = `${formattedSlug} · ${titleMap[route.basePath]}`;
    } else {
      document.title = titleMap[route.basePath];
    }
  }, [route.basePath, route.slug]);

  const value = useMemo<RouterContextValue>(
    () => ({
      route,
      navigate,
      searchOpen,
      setSearchOpen,
      mobileMenuOpen,
      setMobileMenuOpen,
      activeProjectModalSlug,
      openProjectModal: setActiveProjectModalSlug,
      activeToolModalSlug,
      openToolModal: setActiveToolModalSlug,
      axiomOpen,
      axiomInitialPrompt,
      openAxiom,
      closeAxiom,
    }),
    [
      route,
      navigate,
      searchOpen,
      mobileMenuOpen,
      activeProjectModalSlug,
      activeToolModalSlug,
      axiomOpen,
      axiomInitialPrompt,
      openAxiom,
      closeAxiom,
    ],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

import { createContext, useContext } from 'react';
import type { RoutePath } from '../types/content';

export interface ParsedRoute {
  basePath: RoutePath;
  slug: string | null;
  fullPath: string;
}

export interface RouterContextValue {
  route: ParsedRoute;
  navigate: (to: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  activeProjectModalSlug: string | null;
  openProjectModal: (slug: string | null) => void;
  activeToolModalSlug: string | null;
  openToolModal: (slug: string | null) => void;
  axiomOpen: boolean;
  axiomInitialPrompt: string;
  openAxiom: (prompt?: string) => void;
  closeAxiom: () => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

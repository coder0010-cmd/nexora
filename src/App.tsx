import { useEffect } from 'react';
import { AxiomConsoleModal } from './components/axiom/AxiomConsoleModal';
import { ProjectDetailModal } from './components/lab/ProjectDetailModal';
import { CommandSearchModal } from './components/layout/CommandSearchModal';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ToolWorkbenchModal } from './components/tools/ToolWorkbenchModal';
import { RouterProvider } from './context/RouterContext';
import { useRouter } from './context/useRouter';
import { initInteractiveFx } from './lib/interactiveFx';
import { initGlobalSoundEngine } from './lib/soundEngine';
import { AboutPage } from './pages/AboutPage';
import { AetherPage } from './pages/AetherPage';
import { BioAIPage } from './pages/BioAIPage';
import { ExplorerPage } from './pages/ExplorerPage';
import { HomePage } from './pages/HomePage';
import { LabPage } from './pages/LabPage';
import { ResearchPage } from './pages/ResearchPage';
import { SiliconPage } from './pages/SiliconPage';
import { ToolsPage } from './pages/ToolsPage';

function PageSwitch() {
  const { route } = useRouter();

  switch (route.basePath) {
    case '/lab':
      return <LabPage slug={route.slug} />;
    case '/tools':
      return <ToolsPage slug={route.slug} />;
    case '/silicon':
      return <SiliconPage slug={route.slug} />;
    case '/bio-ai':
      return <BioAIPage slug={route.slug} />;
    case '/aether-x':
      return <AetherPage slug={route.slug} />;
    case '/explorer':
      return <ExplorerPage slug={route.slug} />;
    case '/research':
      return <ResearchPage slug={route.slug} />;
    case '/about':
      return <AboutPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export function App() {
  useEffect(() => {
    const cleanupSound = initGlobalSoundEngine();
    const cleanupFx = initInteractiveFx();
    return () => {
      cleanupSound();
      cleanupFx();
    };
  }, []);

  return (
    <RouterProvider>
      <div className="relative min-h-screen bg-[#081A16] text-[#F0F2E9] nx-atmosphere">
        {/* Subtle atmospheric film grain layer */}
        <div
          aria-hidden="true"
          className="nx-grain pointer-events-none fixed inset-0 z-0"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            <PageSwitch />
          </main>

          <Footer />
        </div>

        {/* Global Interactive Overlays */}
        <CommandSearchModal />
        <ProjectDetailModal />
        <ToolWorkbenchModal />
        <AxiomConsoleModal />
      </div>
    </RouterProvider>
  );
}

export default App;

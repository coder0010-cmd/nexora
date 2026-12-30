import { useEffect } from 'react';
import { AxiomConsoleModal } from './components/axiom/AxiomConsoleModal';
import { ProjectDetailModal } from './components/lab/ProjectDetailModal';
import { CommandSearchModal } from './components/layout/CommandSearchModal';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { TelemetryBar } from './components/layout/TelemetryBar';
import { ToolWorkbenchModal } from './components/tools/ToolWorkbenchModal';
import { NeuralMeshBackdrop } from './components/ui/NeuralMeshBackdrop';
import { ProjectEntryCurtain } from './components/ui/ProjectEntryCurtain';
import { RouterProvider } from './context/RouterContext';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { useRouter } from './context/useRouter';
import { initInteractiveFx } from './lib/interactiveFx';
import { initGlobalSoundEngine } from './lib/soundEngine';
import { AboutPage } from './pages/AboutPage';
import { AerionPage } from './pages/AerionPage';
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
    case '/aerion':
      return <AerionPage />;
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
      <WorkspaceProvider>
        <div className="relative min-h-screen bg-[#060608] text-[#f5f6f8] nx-atmosphere">
          {/* Lightweight Ambient Environment: Static Grid + Topographic Contours (desktop) + Neural Mesh */}
          <div
            aria-hidden="true"
            className="nx-ambient-circuit pointer-events-none fixed inset-0 z-0"
          />
          <div
            aria-hidden="true"
            className="nx-ambient-topo pointer-events-none fixed inset-0 z-0 hidden md:block"
          />
          <NeuralMeshBackdrop />

          <div className="relative z-10 flex min-h-screen flex-col overflow-x-clip pb-7">
            <Navbar />

            <main className="flex-1">
              <PageSwitch />
            </main>

            <Footer />
          </div>

          {/* Persistent thin engineering telemetry status bar */}
          <div className="fixed inset-x-0 bottom-0 z-40">
            <TelemetryBar />
          </div>

          {/* Global Interactive Overlays & Side Inspector */}
          <CommandSearchModal />
          <ProjectDetailModal />
          <ToolWorkbenchModal />
          <AxiomConsoleModal />
          <ProjectEntryCurtain />
        </div>
      </WorkspaceProvider>
    </RouterProvider>
  );
}

export default App;

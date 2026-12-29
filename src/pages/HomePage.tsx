import { AboutPreviewSection } from '../components/home/AboutPreviewSection';
import { AetherSection } from '../components/home/AetherSection';
import { ArchitectureSchematic } from '../components/home/ArchitectureSchematic';
import { BioAISection } from '../components/home/BioAISection';
import { BlackHoleLabSection } from '../components/home/BlackHoleLabSection';
import { FeaturedProjectsSection } from '../components/home/FeaturedProjectsSection';
import { HeroSection } from '../components/home/HeroSection';
import { ResearchPreviewSection } from '../components/home/ResearchPreviewSection';
import { SiliconSection } from '../components/home/SiliconSection';
import { TechDiscoveriesSection } from '../components/home/TechDiscoveriesSection';
import { ToolsPreviewSection } from '../components/home/ToolsPreviewSection';

export function HomePage() {
  return (
    <div className="nx-page-enter">
      <HeroSection />
      <ArchitectureSchematic />
      <BlackHoleLabSection />
      <FeaturedProjectsSection />
      <ToolsPreviewSection />
      <BioAISection />
      <SiliconSection />
      <AetherSection />
      <TechDiscoveriesSection />
      <ResearchPreviewSection />
      <AboutPreviewSection />
    </div>
  );
}

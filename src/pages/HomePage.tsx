import { AboutPreviewSection } from '../components/home/AboutPreviewSection';
import { ArchitectureSchematic } from '../components/home/ArchitectureSchematic';
import { FeaturedProjectsSection } from '../components/home/FeaturedProjectsSection';
import { HeroSection } from '../components/home/HeroSection';

export function HomePage() {
  return (
    <div className="nx-page-enter">
      <HeroSection />
      <ArchitectureSchematic />
      <FeaturedProjectsSection />
      <AboutPreviewSection />
    </div>
  );
}

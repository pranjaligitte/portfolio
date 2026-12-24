import { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { ProjectArchive } from '../components/ProjectArchive';
import { SkillsSection } from '../components/SkillsSection';
import { ContactSection } from '../components/ContactSection';

export function Home() {
  useEffect(() => {
    document.title = 'Pranjali Gitte — Computer Engineering & Developer Portfolio';
  }, []);

  return (
    <main>
      <Hero />
      <ProjectArchive />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}

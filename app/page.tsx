import Hero from '@/components/Hero';
import ProfileSummary from '@/components/ProfileSummary';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import LearningJourney from '@/components/LearningJourney';
import FutureGoals from '@/components/FutureGoals';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <ProfileSummary />
      <Skills />
      <Projects />
      <Education />
      <LearningJourney />
      <FutureGoals />
      <Contact />
    </main>
  );
}
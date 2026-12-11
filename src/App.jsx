import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';

import { useLanguage } from './context/LanguageContext.jsx';
import { SECTION_IDS } from './data/uiStrings';
import { useSectionProgress } from './hooks/useSectionProgress';

import PcbBackground from './components/background/PcbBackground.jsx';
import SignalBus from './components/background/SignalBus.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Toast from './components/ui/Toast.jsx';
import Hero from './components/sections/Hero.jsx';
import Experience from './components/sections/Experience.jsx';
import Projects from './components/sections/Projects.jsx';
import Certifications from './components/sections/Certifications.jsx';
import Skills from './components/sections/Skills.jsx';
import Education from './components/sections/Education.jsx';

export default function App() {
  const { ui } = useLanguage();
  const { positions, active } = useSectionProgress(SECTION_IDS);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, tone = 'success') => {
    setToast({ message, tone, key: Date.now() });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        {ui.skipToContent}
      </a>

      <PcbBackground />
      <SignalBus ids={SECTION_IDS} positions={positions} active={active} />

      <Navbar active={active} />

      <main id="main" className="relative">
        <Hero notify={notify} />
        <Experience active={active === 'experience'} />
        <Projects active={active === 'projects'} />
        <Certifications active={active === 'certificates'} />
        <Skills active={active === 'skills'} />
        <Education active={active === 'education'} />
      </main>

      <Footer notify={notify} />
      <Toast toast={toast} onDone={() => setToast(null)} />
    </MotionConfig>
  );
}

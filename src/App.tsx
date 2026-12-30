import { useCallback, useState } from 'react';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useReveal } from './hooks/useReveal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TargetTuningSection } from './components/TargetTuningSection';
import { DurabilitySection } from './components/DurabilitySection';
import { PipelineSection } from './components/PipelineSection';
import { ManifestoFooter } from './components/ManifestoFooter';
import { PartnerDrawer } from './components/PartnerDrawer';
import { RolesDrawer } from './components/RolesDrawer';

export default function App() {
  const reduced = useReducedMotion();
  useSmoothScroll(!reduced);
  useReveal(!reduced);

  const [partnerOpen, setPartnerOpen] = useState(false);
  const [rolesOpen, setRolesOpen] = useState(false);

  const openPartner = useCallback(() => {
    setRolesOpen(false);
    setPartnerOpen(true);
  }, []);
  const openRoles = useCallback(() => {
    setPartnerOpen(false);
    setRolesOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFBFB] text-[#111315]">
      <div className="grain" aria-hidden="true" />
      <Navbar onOpenRoles={openRoles} onOpenPartner={openPartner} />

      <main>
        <HeroSection />
        <TargetTuningSection />
        <DurabilitySection />
        <PipelineSection />
        <ManifestoFooter onOpenPartner={openPartner} />
      </main>

      <PartnerDrawer open={partnerOpen} onClose={() => setPartnerOpen(false)} />
      <RolesDrawer open={rolesOpen} onClose={() => setRolesOpen(false)} onOpenPartner={openPartner} />
    </div>
  );
}



import { useCallback, useEffect, useState } from 'react';

import { AmbientBackdrop } from '@/components/AmbientBackdrop';
import { Toaster } from '@/components/ui/sonner';
import { CollaborateSection } from '@/sections/CollaborateSection';
import { FounderSection } from '@/sections/FounderSection';
import { HeroSection } from '@/sections/HeroSection';
import { LearnSection, type LearnTabId } from '@/sections/LearnSection';
import { MissionSection } from '@/sections/MissionSection';
import { PartnerSection } from '@/sections/PartnerSection';
import { ShareStorySection } from '@/sections/ShareStorySection';
import { SiteFooter } from '@/sections/SiteFooter';
import { SiteHeader } from '@/sections/SiteHeader';

const LEARN_TAB_HASH_MAP: Record<string, LearnTabId> = {
  'tab-what': 'what',
  'panel-what': 'what',
  'tab-symptoms': 'symptoms',
  'panel-symptoms': 'symptoms',
  'tab-body': 'body',
  'panel-body': 'body',
  'tab-awareness': 'awareness',
  'panel-awareness': 'awareness',
};

function scrollAndFocusTarget(sectionId: string): void {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (sectionId === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  target.scrollIntoView({ behavior, block: 'start' });

  const heading =
    target.querySelector<HTMLElement>('h1, h2, h3') ?? target;
  if (!heading.hasAttribute('tabindex')) {
    heading.setAttribute('tabindex', '-1');
  }
  heading.focus({ preventScroll: true });
}

const MOTION_PREF_KEY = 'lupus-voice:motion-paused';

export function App() {
  const [learnOpen, setLearnOpen] = useState(false);
  const [learnTab, setLearnTab] = useState<LearnTabId>('what');
  const [osReducedMotion, setOsReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [motionPaused, setMotionPaused] = useState(() => {
    try {
      return window.sessionStorage.getItem(MOTION_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setOsReducedMotion(event.matches);
    };
    setOsReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleMotion = useCallback(() => {
    setMotionPaused((prev) => {
      const next = !prev;
      try {
        window.sessionStorage.setItem(MOTION_PREF_KEY, String(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const navigate = useCallback(
    (rawId: string, options?: { learnTab?: LearnTabId; updateHash?: boolean }) => {
      const cleanId = rawId.replace(/^#/, '');
      const shouldUpdateHash = options?.updateHash !== false;

      const mappedLearnTab = options?.learnTab ?? LEARN_TAB_HASH_MAP[cleanId];
      const targetId = cleanId === 'contact' ? 'collaborate' : cleanId;
      if (targetId === 'learn' || mappedLearnTab) {
        setLearnOpen(true);
        if (mappedLearnTab) {
          setLearnTab(mappedLearnTab);
        }
      }

      if (shouldUpdateHash) {
        const nextHash = targetId === 'top' ? '#top' : `#${targetId}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }

      const scrollId = mappedLearnTab ? 'learn' : targetId;
      requestAnimationFrame(() => {
        scrollAndFocusTarget(scrollId);
      });
    },
    [],
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;

      const mappedTab = LEARN_TAB_HASH_MAP[hash];
      if (hash === 'learn' || mappedTab) {
        setLearnOpen(true);
        if (mappedTab) setLearnTab(mappedTab);
        requestAnimationFrame(() => {
          document.getElementById('learn')?.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      } else if (hash === 'partner') {
        requestAnimationFrame(() => {
          document.getElementById('partner')?.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      } else if (hash === 'collaborate' || hash === 'contact') {
        requestAnimationFrame(() => {
          document.getElementById('collaborate')?.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      } else if (hash === 'share-story' || hash === 'story-form') {
        requestAnimationFrame(() => {
          document.getElementById('share-story')?.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  return (
    <div id="top" className="relative min-h-svh flex flex-col">
      <AmbientBackdrop paused={motionPaused || osReducedMotion} />

      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <SiteHeader
        onNavigate={navigate}
        showMotionControl={!osReducedMotion}
        motionPaused={motionPaused}
        onToggleMotion={toggleMotion}
      />

      <main id="main" className="relative z-10 flex-1">
        <HeroSection onNavigate={navigate} />
        <FounderSection />
        <MissionSection />
        <LearnSection
          open={learnOpen}
          onOpenChange={setLearnOpen}
          activeTab={learnTab}
          onTabChange={setLearnTab}
          onNavigateToStory={() => navigate('share-story')}
        />
        <PartnerSection />
        <CollaborateSection />
        <ShareStorySection />
      </main>

      <SiteFooter />
      <Toaster position="bottom-center" />
    </div>
  );
}
export default App;

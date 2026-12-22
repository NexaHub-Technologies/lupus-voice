import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { Menu, Pause, Play } from 'lucide-react';
import { ButterflyMark } from '@/components/ButterflyMark';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

export interface SiteHeaderProps {
  onNavigate: (sectionId: string) => void;
  showMotionControl?: boolean;
  motionPaused?: boolean;
  onToggleMotion?: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'mission', label: 'Mission' },
  { id: 'learn', label: 'Learn' },
  { id: 'collaborate', label: 'Connect' },
  { id: 'share-story', label: 'Share Story' },
] as const;

export function SiteHeader({
  onNavigate,
  showMotionControl = false,
  motionPaused = false,
  onToggleMotion,
}: SiteHeaderProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const sheetOpenRef = useRef(false);
  const pendingNavRef = useRef(false);

  const handleSheetOpenChange = (open: boolean) => {
    sheetOpenRef.current = open;
    setSheetOpen(open);
    if (open) {
      setIsHidden(false);
    }
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    closeSheet = false
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    if (closeSheet) {
      pendingNavRef.current = true;
      handleSheetOpenChange(false);
    }
    onNavigate(sectionId);
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const visibleIds = new Set<string>();
    const observedIds = ['intro', ...NAV_ITEMS.map((item) => item.id)];

    const syncActiveSection = () => {
      if (window.scrollY < 160 && visibleIds.has('intro')) {
        setActiveId(null);
        return;
      }

      const match = NAV_ITEMS.find((item) => visibleIds.has(item.id));
      if (match) {
        setActiveId(match.id);
      } else if (window.scrollY < 160) {
        setActiveId(null);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }
        syncActiveSection();
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: 0,
      }
    );

    for (const id of observedIds) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined') {
      return;
    }

    if (CSS.supports('container-type', 'scroll-state')) {
      return;
    }

    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (sheetOpenRef.current) {
        setIsHidden(false);
        lastY = currentY;
        return;
      }

      const headerHeight = headerRef.current?.offsetHeight ?? 72;
      if (currentY <= headerHeight) {
        setIsHidden(false);
      } else if (currentY > lastY + 6) {
        setIsHidden(true);
      } else if (currentY < lastY - 6) {
        setIsHidden(false);
      }

      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        'site-header sticky top-0 z-40 border-b border-border bg-[#FAF7FE]/90 backdrop-blur-md',
        isHidden && 'is-hidden'
      )}
      data-sheet-open={sheetOpen ? 'true' : 'false'}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8 lg:px-10">
        <a
          href="#top"
          onClick={(event) => handleNavClick(event, 'top')}
          className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full pr-2 text-[#1E102F] transition-colors hover:text-[#44206B]"
        >
          <span
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#E3D6F5] bg-[#F3ECFC] text-[#44206B] shadow-[var(--shadow-plum-sm)]"
            aria-hidden="true"
          >
            <ButterflyMark className="h-auto w-6" />
          </span>
          <span className="font-display text-lg font-semibold tracking-[-0.015em] whitespace-nowrap">
            {siteConfig.brandDisplayName}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleNavClick(event, item.id)}
                className={cn(
                  'inline-flex min-h-12 items-center border-b-2 px-3.5 text-sm whitespace-nowrap transition-colors',
                  isActive
                    ? 'border-[#5B2C8E] font-semibold text-[#1E102F]'
                    : 'border-transparent font-medium text-[#4E425F] hover:border-[#C7B1E6] hover:text-[#1E102F]'
                )}
              >
                {item.label}
              </a>
            );
          })}

          {showMotionControl && onToggleMotion && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onToggleMotion}
              aria-label={
                motionPaused
                  ? 'Play background motion'
                  : 'Pause background motion'
              }
              className="ml-2 h-10 min-h-10 gap-1.5 rounded-full border-[#DDD2EC] bg-white/90 px-3.5 text-xs font-semibold text-[#2D1647] hover:border-[#A480CF] hover:bg-[#F3ECFC] hover:text-[#1E102F]"
            >
              {motionPaused ? (
                <Play className="size-3.5" aria-hidden="true" />
              ) : (
                <Pause className="size-3.5" aria-hidden="true" />
              )}
              <span>{motionPaused ? 'Play motion' : 'Pause motion'}</span>
            </Button>
          )}
        </nav>

        <div className="md:hidden">
          <Sheet open={sheetOpen} onOpenChange={handleSheetOpenChange}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="h-12 min-h-12 gap-2 rounded-full border-border bg-white px-4 text-[#1E102F] shadow-[var(--shadow-plum-sm)] hover:bg-[#F3ECFC] hover:text-[#1E102F]"
              >
                <Menu className="size-4" aria-hidden="true" />
                <span>Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(82vw,20rem)] border-l border-border bg-white p-6"
              onCloseAutoFocus={(event) => {
                if (pendingNavRef.current) {
                  pendingNavRef.current = false;
                  event.preventDefault();
                }
              }}
            >
              <SheetHeader className="gap-1.5 border-b border-border p-0 pr-8 pb-4 text-left">
                <SheetTitle className="font-display text-xl font-semibold text-[#1E102F]">
                  {siteConfig.brandDisplayName}
                </SheetTitle>
                <SheetDescription className="text-sm text-[#4E425F]">
                  Jump to any section
                </SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => handleNavClick(event, item.id, true)}
                      className={cn(
                        'flex min-h-12 items-center rounded-xl border-l-[3px] px-3.5 text-base transition-colors',
                        isActive
                          ? 'border-[#5B2C8E] bg-[#F3ECFC] font-semibold text-[#1E102F]'
                          : 'border-transparent font-medium text-[#4E425F] hover:bg-[#FAF7FE] hover:text-[#1E102F]'
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              {showMotionControl && onToggleMotion && (
                <div className="mt-4 border-t border-border pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onToggleMotion}
                    aria-label={
                      motionPaused
                        ? 'Play background motion'
                        : 'Pause background motion'
                    }
                    className="h-12 min-h-12 w-full justify-start gap-2.5 rounded-xl border-[#DDD2EC] bg-[#FAF7FE] px-3.5 text-sm font-semibold text-[#2D1647] hover:bg-[#F3ECFC] hover:text-[#1E102F]"
                  >
                    {motionPaused ? (
                      <Play className="size-4" aria-hidden="true" />
                    ) : (
                      <Pause className="size-4" aria-hidden="true" />
                    )}
                    <span>
                      {motionPaused ? 'Play background motion' : 'Pause background motion'}
                    </span>
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

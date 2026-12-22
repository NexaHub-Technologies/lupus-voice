import type { MouseEvent } from 'react';
import { ArrowRight, BookOpen, Feather, Handshake, type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

export interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

interface PathwayItem {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  featured?: boolean;
}

const PATHWAYS: readonly PathwayItem[] = [
  {
    id: 'learn',
    title: 'Learn About Lupus',
    subtitle: 'What lupus is, symptoms & why awareness matters',
    icon: BookOpen,
    featured: true,
  },
  {
    id: 'collaborate',
    title: 'Connect & Collaborate',
    subtitle: 'Reach out on WhatsApp or email to partner & connect',
    icon: Handshake,
  },
  {
    id: 'share-story',
    title: 'Share Your Story',
    subtitle: 'Speak openly or anonymously in a safe space',
    icon: Feather,
  },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const handlePathwayClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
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
    onNavigate(sectionId);
  };

  return (
    <section
      id="intro"
      tabIndex={-1}
      className="hero-aura overflow-x-clip pt-9 pb-14 md:pt-16 md:pb-20"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto grid max-w-6xl gap-9 px-5 sm:px-8 md:gap-14 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16">
          <div className="flex flex-col items-start gap-5 sm:gap-6">
            <Badge
              variant="secondary"
              className="inline-flex items-center gap-2 rounded-full border border-[#E3D6F5] bg-white px-3.5 py-1.5 text-left text-xs font-semibold tracking-wide whitespace-normal text-[#44206B] shadow-xs"
            >
              <span
                className="size-2 shrink-0 rounded-full bg-[#7442AB]"
                aria-hidden="true"
              />
              <span>{siteConfig.tagline}</span>
            </Badge>

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.35rem,5vw,4.05rem)] font-medium leading-[1.06] tracking-[0.015em] text-[#1E102F]"
            >
              {siteConfig.brandName}
            </h1>

            <div className="flex flex-col gap-4">
              <p className="text-[clamp(1.125rem,2vw,1.35rem)] font-medium leading-[1.5] text-[#2D1647]">
                Hi, I'm Enekole! Welcome to The Lupus Voice.
              </p>
              <p className="max-w-[58ch] text-[1.0625rem] leading-[1.72] text-[#4E425F]">
                This is a platform dedicated to raising awareness about lupus, sharing real-life
                experiences and giving people living with lupus a space to express themselves and
                be heard.
              </p>
              <blockquote className="max-w-[52ch] border-l-[3px] border-[#A480CF] pl-4 font-display text-[1.0625rem] italic leading-[1.6] text-[#44206B] sm:text-[1.15rem]">
                I believe everyone deserves to understand lupus, and every lupus story deserves to
                be heard.
              </blockquote>
            </div>
          </div>

          <figure className="mx-auto aspect-[560/620] w-full max-w-[17.5rem] overflow-hidden rounded-[22px] border border-border bg-white shadow-[var(--shadow-plum-md)] sm:max-w-[23rem] lg:max-w-[27rem]">
            <img
              src="./images/hero-butterfly.svg"
              width={560}
              height={620}
              decoding="async"
              fetchPriority="high"
              alt="Minimalist lavender and deep plum butterfly ascending beside botanical lavender sprigs"
              className="h-full w-full object-cover"
            />
          </figure>
        </div>

        <nav id="pathways" aria-label="Main pathways">
          <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
            {PATHWAYS.map(({ id, title, subtitle, icon: Icon, featured }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => handlePathwayClick(event, id)}
                className="group block h-full rounded-[20px]"
              >
                <Card
                  className={cn(
                    'h-full min-h-[88px] flex-row items-center gap-4 rounded-[20px] px-5 py-5 sm:px-6',
                    'motion-safe:transition-[transform,box-shadow,background-color,border-color] motion-safe:duration-200',
                    'group-hover:-translate-y-0.5',
                    featured
                      ? 'border-[#44206B] bg-[#44206B] text-white shadow-[var(--shadow-plum-md)] group-hover:bg-[#38195A] group-hover:shadow-[var(--shadow-plum-lg)]'
                      : 'border-border bg-white text-[#1E102F] shadow-[var(--shadow-plum-sm)] group-hover:border-[#C7B1E6] group-hover:shadow-[var(--shadow-plum-md)]'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border',
                      featured
                        ? 'border-white/20 bg-white/14 text-white'
                        : 'border-[#E3D6F5] bg-[#F3ECFC] text-[#44206B]'
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="size-5" />
                  </span>

                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span
                      className={cn(
                        'font-display text-[1.125rem] font-medium leading-snug',
                        featured ? 'text-white' : 'text-[#1E102F]'
                      )}
                    >
                      {title}
                    </span>
                    <span
                      className={cn(
                        'text-sm leading-snug',
                        featured ? 'text-[#E3D6F5]' : 'text-[#4E425F]'
                      )}
                    >
                      {subtitle}
                    </span>
                  </span>

                  <ArrowRight
                    className={cn(
                      'size-5 shrink-0 motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-1',
                      featured ? 'text-[#E3D6F5]' : 'text-[#5B2C8E]'
                    )}
                    aria-hidden="true"
                  />
                </Card>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}

import { useEffect, useRef, type ReactNode } from 'react';
import {
  Activity,
  ArrowRight,
  Bone,
  ChevronDown,
  CloudFog,
  Droplets,
  Flame,
  HeartPulse,
  Info,
  Moon,
  Snowflake,
  Sparkles,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export type LearnTabId = 'what' | 'symptoms' | 'body' | 'awareness';

export interface LearnSectionProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeTab: LearnTabId;
  onTabChange: (tab: LearnTabId) => void;
  onNavigateToStory: () => void;
}

interface QuickJumpItem {
  id: LearnTabId;
  label: string;
}

interface TabItem {
  id: LearnTabId;
  label: string;
  icon: LucideIcon;
}

interface SymptomItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface BodySystemItem {
  title: string;
  description: string;
}

interface AwarenessPillar {
  number: string;
  title: string;
  description: ReactNode;
}

const QUICK_JUMPS: QuickJumpItem[] = [
  { id: 'what', label: 'What Is Lupus?' },
  { id: 'symptoms', label: '8 Common Symptoms' },
  { id: 'body', label: '6 Body Systems' },
  { id: 'awareness', label: 'Why Awareness Matters' },
];

const TABS: TabItem[] = [
  { id: 'what', label: 'What Is Lupus?', icon: Info },
  { id: 'symptoms', label: 'Common Symptoms', icon: Activity },
  { id: 'body', label: 'How It Affects the Body', icon: HeartPulse },
  { id: 'awareness', label: 'Why Awareness Matters', icon: Sparkles },
];

const OVERVIEW_CHIPS = [
  'Not contagious',
  'Flares & remission',
  'Uniquely personal',
];

const OVERVIEW_STATS = [
  {
    value: '~9 in 10',
    label:
      'People diagnosed with lupus are women, most often between ages 15 and 44.',
  },
  {
    value: 'No two alike',
    label:
      'Symptoms shift over time between active flares and quieter periods of remission.',
  },
  {
    value: 'Often invisible',
    label:
      'Someone can look completely fine on the outside while managing deep fatigue or pain.',
  },
];

const SYMPTOMS: SymptomItem[] = [
  {
    title: 'Extreme Fatigue',
    description:
      'Deep, persistent exhaustion that ordinary rest or sleep does not always relieve.',
    icon: Moon,
  },
  {
    title: 'Butterfly (Malar) Rash',
    description:
      'A redness or rash across the cheeks and bridge of the nose, often triggered by light.',
    icon: Sparkles,
  },
  {
    title: 'Joint & Muscle Pain',
    description:
      'Stiffness, aching, or swelling — frequently in the hands, wrists, and knees.',
    icon: Bone,
  },
  {
    title: 'Sun Sensitivity',
    description:
      'UV light from sunlight or indoor bulbs can trigger skin flares, rashes, or exhaustion.',
    icon: Sun,
  },
  {
    title: 'Unexplained Fevers',
    description:
      'Low-grade, recurring fevers without a clear infection that signal active inflammation.',
    icon: Flame,
  },
  {
    title: 'Brain Fog',
    description:
      'Trouble with memory, focus, or finding words during active periods of inflammation.',
    icon: CloudFog,
  },
  {
    title: "Raynaud's Phenomenon",
    description:
      'Fingers or toes turning pale, blue, or numb in cold weather or during stress.',
    icon: Snowflake,
  },
  {
    title: 'Hair & Mouth Changes',
    description:
      'Painless mouth or nose sores and temporary thinning hair, especially during flares.',
    icon: Droplets,
  },
];

const BODY_SYSTEMS: BodySystemItem[] = [
  {
    title: 'Skin & Hair',
    description:
      'Rashes, heightened UV sensitivity, hives, painless mouth or nose sores, and temporary thinning hair.',
  },
  {
    title: 'Joints & Muscles',
    description:
      'Morning stiffness, tenderness, swelling, and aching muscles that can limit everyday movement during flares.',
  },
  {
    title: 'Kidneys',
    description:
      'Lupus nephritis can quietly affect kidney filtering — routine lab checks help catch changes early.',
  },
  {
    title: 'Heart & Lungs',
    description:
      'Inflammation around the lining of the lungs or heart can cause chest discomfort or shortness of breath.',
  },
  {
    title: 'Brain & Nervous System',
    description:
      'Headaches, dizziness, mood shifts, or cognitive fog connected to nervous system inflammation.',
  },
  {
    title: 'Blood & Circulation',
    description:
      'Anemia, changes in blood cell counts, clotting concerns, or reduced blood flow to fingers and toes.',
  },
];

const AWARENESS_PILLARS: AwarenessPillar[] = [
  {
    number: '01',
    title: 'Earlier Understanding',
    description:
      'Because lupus mimics many other conditions, awareness helps people recognize patterns sooner and advocate clearly at appointments.',
  },
  {
    number: '02',
    title: 'Breaking Silence & Stigma',
    description:
      'Invisible illness should never mean feeling disbelieved. Honest language replaces doubt with empathy at home, school, and work.',
  },
  {
    number: '03',
    title: 'Global Solidarity',
    description: (
      <>
        Each year, <strong className="font-semibold text-[#2D1647]">May</strong>{' '}
        is Lupus Awareness Month and{' '}
        <strong className="font-semibold text-[#2D1647]">May 10</strong> is
        World Lupus Day — uniting voices worldwide so no warrior walks alone.
      </>
    ),
  },
];

export function LearnSection({
  open,
  onOpenChange,
  activeTab,
  onTabChange,
  onNavigateToStory,
}: LearnSectionProps) {
  const triggerRefs = useRef<Partial<Record<LearnTabId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    if (!open) return;
    const activeEl = triggerRefs.current[activeTab];
    activeEl?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeTab, open]);

  const handleQuickJump = (tabId: LearnTabId) => {
    onTabChange(tabId);
    onOpenChange(true);
  };

  return (
    <section
      id="learn"
      className="bg-white/62 py-16 md:py-24"
      aria-labelledby="learn-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="mb-4 bg-[#F3ECFC] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#44206B]"
          >
            Lupus Education
          </Badge>
          <h2
            id="learn-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#1E102F] sm:text-4xl md:text-[2.75rem]"
          >
            Learn About Lupus
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4E425F] sm:text-lg">
            Clear, compassionate essentials on what lupus is, how it shows up,
            and why awareness changes lives.
          </p>
        </div>

        {/* Quick-Jump Topic Strip */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="group"
          aria-label="Jump straight to a lupus education topic"
        >
          {QUICK_JUMPS.map((jump) => {
            const isActive = open && activeTab === jump.id;
            return (
              <Button
                key={jump.id}
                type="button"
                variant="outline"
                onClick={() => handleQuickJump(jump.id)}
                className={cn(
                  'h-auto min-h-12 rounded-full border-[#E3D6F5] bg-[#FAF7FE] px-5 py-2.5 text-sm font-semibold text-[#2D1647] shadow-none transition-colors hover:border-[#5B2C8E] hover:bg-[#F3ECFC] hover:text-[#2D1647]',
                  isActive && 'border-[#5B2C8E] bg-[#F3ECFC]'
                )}
              >
                {jump.label}
              </Button>
            );
          })}
        </div>

        {/* Collapsible Guide Container */}
        <Card className="mt-8 gap-0 overflow-hidden rounded-[22px] border-border bg-white py-0 shadow-[var(--shadow-plum-sm)]">
          <Collapsible open={open} onOpenChange={onOpenChange}>
            <CollapsibleTrigger asChild>
              <button
                type="button"
                className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF7FE] sm:px-7"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F3ECFC] text-[#44206B]">
                    <ChevronDown
                      aria-hidden="true"
                      className="disclosure-chevron size-5 transition-transform duration-200"
                    />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-display text-lg font-semibold leading-snug text-[#1E102F] sm:text-xl">
                      Explore the Lupus Guide
                    </span>
                    <span className="mt-0.5 text-sm text-[#4E425F]">
                      4 short sections · What lupus is, symptoms, body impact
                      &amp; awareness
                    </span>
                  </span>
                </span>
                <Badge
                  variant="secondary"
                  aria-hidden="true"
                  className="hidden shrink-0 bg-[#F3ECFC] px-3 py-1 text-xs font-semibold text-[#44206B] sm:inline-flex"
                >
                  {open ? 'Collapse' : 'Expand'}
                </Badge>
              </button>
            </CollapsibleTrigger>

            <CollapsibleContent className="border-t border-border p-5 sm:p-7 md:p-8">
              <Tabs
                value={activeTab}
                onValueChange={(value) => onTabChange(value as LearnTabId)}
                className="gap-6"
              >
                <TabsList
                  variant="line"
                  aria-label="Lupus education sections"
                  className="flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b border-border bg-transparent p-0 pb-0 [scrollbar-width:thin]"
                >
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <TabsTrigger
                        key={tab.id}
                        ref={(el) => {
                          triggerRefs.current[tab.id] = el;
                        }}
                        value={tab.id}
                        className="h-auto min-h-12 flex-none rounded-none border-x-0 border-t-0 border-b-[3px] border-transparent bg-transparent px-4 py-3 text-sm font-semibold text-[#4E425F] shadow-none transition-colors after:hidden hover:text-[#2D1647] data-[state=active]:border-[#5B2C8E] data-[state=active]:bg-transparent data-[state=active]:text-[#2D1647] data-[state=active]:shadow-none"
                      >
                        <Icon aria-hidden="true" className="size-4" />
                        <span>{tab.label}</span>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>

                {/* Tab 1: What Is Lupus? */}
                <TabsContent value="what" className="grid gap-6">
                  <div className="max-w-3xl space-y-4">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1E102F]">
                      Understanding systemic lupus erythematosus (SLE)
                    </h3>
                    <p className="text-base leading-relaxed text-[#4E425F]">
                      Lupus — most commonly systemic lupus erythematosus (SLE) —
                      is a chronic autoimmune disease. Instead of protecting the
                      body only from infections, the immune system mistakenly
                      creates{' '}
                      <strong className="font-semibold text-[#2D1647]">
                        autoantibodies
                      </strong>{' '}
                      that target healthy tissues and organs, causing
                      inflammation, swelling, and pain.
                    </p>
                    <p className="text-base leading-relaxed text-[#4E425F]">
                      Anyone can develop lupus, including men, children, and
                      older adults, though it disproportionately affects women
                      of childbearing age and people of African, Asian,
                      Hispanic/Latino, Native American, and Pacific Islander
                      heritage.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {OVERVIEW_CHIPS.map((chip) => (
                        <Badge
                          key={chip}
                          variant="secondary"
                          className="border border-[#E3D6F5] bg-[#FAF7FE] px-3.5 py-1.5 text-xs font-semibold text-[#2D1647]"
                        >
                          {chip}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {OVERVIEW_STATS.map((stat) => (
                      <Card
                        key={stat.value}
                        className="gap-2 rounded-2xl border-[#E3D6F5] bg-[#FAF7FE] p-5 shadow-none"
                      >
                        <p className="font-display text-2xl font-semibold text-[#44206B]">
                          {stat.value}
                        </p>
                        <p className="text-sm leading-relaxed text-[#4E425F]">
                          {stat.label}
                        </p>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Tab 2: Common Symptoms */}
                <TabsContent value="symptoms" className="grid gap-6">
                  <div className="max-w-3xl space-y-2">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1E102F]">
                      Eight common symptoms of lupus
                    </h3>
                    <p className="text-base leading-relaxed text-[#4E425F]">
                      Symptoms vary widely from person to person and often come
                      and go over time. Recognizing these patterns helps people
                      and clinicians connect the dots earlier.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {SYMPTOMS.map((symptom) => {
                      const Icon = symptom.icon;
                      return (
                        <Card
                          key={symptom.title}
                          className="gap-3 rounded-2xl border-[#E3D6F5] bg-[#FAF7FE]/75 p-5 shadow-none"
                        >
                          <div className="flex size-10 items-center justify-center rounded-xl bg-[#F3ECFC] text-[#44206B]">
                            <Icon aria-hidden="true" className="size-5" />
                          </div>
                          <div className="space-y-1.5">
                            <h4 className="font-display text-lg font-semibold leading-snug text-[#1E102F]">
                              {symptom.title}
                            </h4>
                            <p className="text-sm leading-relaxed text-[#4E425F]">
                              {symptom.description}
                            </p>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </TabsContent>

                {/* Tab 3: How It Affects the Body */}
                <TabsContent value="body" className="grid gap-6">
                  <div className="max-w-3xl space-y-2">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1E102F]">
                      Six body systems lupus can affect
                    </h3>
                    <p className="text-base leading-relaxed text-[#4E425F]">
                      Because inflammation can travel anywhere in the body,
                      lupus can affect multiple organ systems. Regular care
                      helps monitor changes and protect long-term health.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {BODY_SYSTEMS.map((system) => (
                      <Card
                        key={system.title}
                        className="gap-2 rounded-2xl border-border border-t-[3px] border-t-[#C7B1E6] bg-white p-5 shadow-[var(--shadow-plum-sm)]"
                      >
                        <h4 className="font-display text-lg font-semibold text-[#1E102F]">
                          {system.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-[#4E425F]">
                          {system.description}
                        </p>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Tab 4: Why Awareness Matters */}
                <TabsContent value="awareness" className="grid gap-6">
                  <div className="max-w-3xl space-y-2">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1E102F]">
                      Why awareness changes lives
                    </h3>
                    <p className="text-base leading-relaxed text-[#4E425F]">
                      When people understand what lupus feels like beyond the
                      surface, isolation shrinks and support grows stronger.
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {AWARENESS_PILLARS.map((pillar) => (
                      <Card
                        key={pillar.number}
                        className="gap-3 rounded-2xl border-[#E3D6F5] bg-white p-5 shadow-[var(--shadow-plum-sm)]"
                      >
                        <span className="font-display text-2xl font-semibold text-[#7442AB]">
                          {pillar.number}
                        </span>
                        <div className="space-y-1.5">
                          <h4 className="font-display text-lg font-semibold text-[#1E102F]">
                            {pillar.title}
                          </h4>
                          <p className="text-sm leading-relaxed text-[#4E425F]">
                            {pillar.description}
                          </p>
                        </div>
                      </Card>
                    ))}
                  </div>

                  <Card className="flex flex-col items-start justify-between gap-5 rounded-2xl border-[#E3D6F5] bg-[#FAF7FE] p-6 shadow-none sm:flex-row sm:items-center sm:p-7">
                    <div className="max-w-xl space-y-1.5">
                      <h4 className="font-display text-xl font-semibold text-[#1E102F]">
                        Your lived perspective helps someone else feel seen
                      </h4>
                      <p className="text-sm leading-relaxed text-[#4E425F]">
                        Whether you are living with lupus, loving someone who
                        does, or learning alongside us, your voice strengthens
                        this community.
                      </p>
                    </div>
                    <Button
                      type="button"
                      onClick={onNavigateToStory}
                      className="h-auto min-h-12 shrink-0 rounded-full bg-[#44206B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B2C8E]"
                    >
                      Share Your Story
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Button>
                  </Card>
                </TabsContent>
              </Tabs>

              {/* Gentle Medical Note Accordion */}
              <Accordion
                type="single"
                collapsible
                className="mt-6 rounded-xl border border-border bg-[#FAF7FE]/60 px-5"
              >
                <AccordionItem value="medical-note" className="border-b-0">
                  <AccordionTrigger className="min-h-12 items-center py-4 text-left text-base font-semibold text-[#2D1647] hover:text-[#44206B] hover:no-underline">
                    A gentle medical note &amp; when to speak with a doctor
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pb-5 text-sm leading-relaxed text-[#4E425F]">
                    <p>
                      The Lupus Voice shares awareness, education, and lived
                      perspectives to support understanding and community — it
                      does not provide medical advice, diagnosis, or treatment.
                    </p>
                    <p>
                      If you are noticing ongoing symptoms like unexplained
                      fatigue, recurring fevers, joint pain, or sun-sensitive
                      rashes, consider speaking with a primary care doctor or
                      rheumatologist. Bringing a simple symptom log — noting
                      dates, triggers like sunlight, energy levels, and photos
                      of any rashes or swelling — can make those conversations
                      clearer and more productive.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CollapsibleContent>
          </Collapsible>
        </Card>
      </div>
    </section>
  );
}

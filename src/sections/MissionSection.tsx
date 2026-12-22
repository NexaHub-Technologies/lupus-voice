import { Compass, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function MissionSection() {
  return (
    <section
      id="mission"
      tabIndex={-1}
      className="bg-[#F3ECFC]/52 py-16 md:py-24"
      aria-labelledby="mission-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center md:mb-14">
          <Badge
            variant="secondary"
            className="border border-[#E3D6F5] bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-[#44206B] shadow-xs"
          >
            My Mission &amp; Vision
          </Badge>
          <h2
            id="mission-heading"
            className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium leading-[1.16] tracking-[-0.02em] text-[#1E102F]"
          >
            Why The Lupus Voice Exists
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-7">
          <Card className="h-full gap-5 rounded-[22px] border border-[#DDD2EC] bg-white p-7 shadow-[var(--shadow-plum-md)] sm:p-9">
            <CardHeader className="flex flex-col items-start gap-4 p-0">
              <div className="flex items-center gap-3.5">
                <span
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#E3D6F5] bg-[#F3ECFC] text-[#44206B]"
                  aria-hidden="true"
                >
                  <Compass className="size-6" />
                </span>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#5B2C8E] uppercase">
                  Purpose
                </p>
              </div>
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,1.95rem)] font-medium leading-tight text-[#1E102F]">
                Mission
              </h3>
            </CardHeader>

            <CardContent className="p-0">
              <p className="text-[1.0625rem] leading-[1.72] text-[#4E425F]">
                To educate the public about lupus, raise awareness and empower people living with
                lupus to share their experiences and feel heard.
              </p>
            </CardContent>
          </Card>

          <Card
            data-surface="dark"
            className="h-full gap-5 rounded-[22px] border border-[#44206B] bg-[#2D1647] p-7 text-white shadow-[var(--shadow-plum-lg)] sm:p-9"
          >
            <CardHeader className="flex flex-col items-start gap-4 p-0">
              <div className="flex items-center gap-3.5">
                <span
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#5B2C8E]/70 bg-[#44206B] text-[#E3D6F5]"
                  aria-hidden="true"
                >
                  <Sparkles className="size-6" />
                </span>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#C7B1E6] uppercase">
                  Looking Ahead
                </p>
              </div>
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,1.95rem)] font-medium leading-tight text-white">
                Vision
              </h3>
            </CardHeader>

            <CardContent className="p-0">
              <p className="text-[1.0625rem] leading-[1.72] text-[#F3ECFC]">
                A world where lupus is understood, patients are supported and no lupus experience
                is overlooked or unheard.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

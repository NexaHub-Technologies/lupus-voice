import { ButterflyMark } from '@/components/ButterflyMark';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { siteConfig } from '@/config/site';

export function FounderSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="bg-white/62 py-16 md:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:gap-16 lg:px-10">
        <Card className="mx-auto w-full max-w-[23rem] gap-0 overflow-hidden rounded-[22px] border-border bg-[#FAF7FE] py-0 shadow-[var(--shadow-plum-md)] lg:mx-0">
          <div className="aspect-[4/5] w-full overflow-hidden border-b border-[#E3D6F5] bg-[#F3ECFC]">
            <img
              src="./images/founder-enekole.jpg"
              width={976}
              height={1198}
              loading="lazy"
              decoding="async"
              alt="Portrait of Enekole, founder of The Lupus Voice"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <CardContent className="flex flex-col gap-5 p-6 sm:p-7">
            <div className="flex items-center gap-3.5">
              <span
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#E3D6F5] bg-white text-[#44206B] shadow-[var(--shadow-plum-sm)]"
                aria-hidden="true"
              >
                <ButterflyMark className="h-auto w-7" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg font-medium leading-snug text-[#1E102F]">
                  {siteConfig.founderName}{' '}
                  <span aria-hidden="true" className="text-[#7442AB]">
                    •
                  </span>{' '}
                  Founder
                </p>
                <p className="text-sm text-[#4E425F]">
                  Diagnosed with Lupus in {siteConfig.diagnosedYear}
                </p>
              </div>
            </div>

            <Separator className="bg-border" />

            <blockquote className="font-display text-[1.125rem] italic leading-[1.55] text-[#44206B]">
              “Every lupus story deserves to be heard.”
            </blockquote>
          </CardContent>
        </Card>

        <div className="flex flex-col items-start gap-5 sm:gap-6">
          <div className="flex flex-col items-start gap-3">
            <Badge
              variant="secondary"
              className="border border-[#E3D6F5] bg-[#F3ECFC] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#44206B]"
            >
              About the Founder
            </Badge>
            <h2
              id="about-heading"
              className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium leading-[1.16] tracking-[-0.02em] text-[#1E102F]"
            >
              A Little About Me
            </h2>
          </div>

          <div className="flex max-w-[60ch] flex-col gap-5">
            <p className="text-[1.125rem] font-medium leading-[1.68] text-[#2D1647]">
              I'm Enekole, a 22-year-old young lady diagnosed with lupus in 2024.
            </p>

            <p className="text-[1.0625rem] leading-[1.72] text-[#4E425F]">
              Since my diagnosis, I've experienced several struggles that I know many other lupus
              patients can relate to. Along my journey, I realised just how little people knew about
              lupus and how misunderstood the condition could be.
            </p>

            <p className="border-l-[3px] border-[#7442AB] pl-4 font-display text-xl leading-[1.42] text-[#44206B] sm:text-[1.3rem]">
              That inspired me to create The Lupus Voice.
            </p>

            <p className="text-[1.0625rem] leading-[1.72] text-[#4E425F]">
              I want more people to understand lupus, know what living with it feels like, and hear
              the experiences of those of us navigating life with this condition.
            </p>

            <p className="text-[1.0625rem] leading-[1.72] text-[#4E425F]">
              This is my little way of speaking up, spreading awareness and making sure our voices
              are heard.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

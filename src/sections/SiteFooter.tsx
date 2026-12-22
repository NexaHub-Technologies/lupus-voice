import { ArrowUp } from 'lucide-react';

import { ButterflyMark } from '@/components/ButterflyMark';
import { Separator } from '@/components/ui/separator';
import { siteConfig } from '@/config/site';

export function SiteFooter() {
  return (
    <footer
      className="relative z-10 border-t border-[#A480CF]/30 bg-[#2D1647] text-white"
      data-surface="dark"
    >
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-10 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center text-center">
          <ButterflyMark className="h-auto w-24 text-[#C7B1E6]" />

          <p className="mt-5 font-display text-xl font-medium tracking-[0.06em] text-white">
            {siteConfig.brandName}
          </p>

          <p className="mt-2 text-base text-[#E3D6F5]">
            Founded by {siteConfig.founderName}.
          </p>

          <p className="mt-1.5 font-display text-lg italic text-[#C7B1E6]">
            {siteConfig.tagline}
          </p>
        </div>

        <Separator className="my-8 bg-[#A480CF]/25" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-[#E3D6F5] sm:flex-row">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandDisplayName}. All
            Rights Reserved.
          </p>

          <nav
            aria-label="Footer utility"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-4"
          >
            <a
              href="#top"
              className="inline-flex min-h-12 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[#E3D6F5] transition-colors hover:bg-white/10 hover:text-white"
            >
              <ArrowUp aria-hidden="true" className="size-4" />
              Back to top
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

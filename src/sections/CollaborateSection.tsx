import type { ComponentType, SVGProps } from 'react';
import {
  ArrowUpRight,
  Handshake,
  HeartHandshake,
  Mail,
  Megaphone,
  Mic,
} from 'lucide-react';
import { toast } from 'sonner';

import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from '@/components/SocialIcons';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  getEmailHref,
  getSocialHref,
  getWhatsAppHref,
  isPlaceholder,
  siteConfig,
} from '@/config/site';
import { cn } from '@/lib/utils';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface SocialChannel {
  id: string;
  label: string;
  value: string;
  href: string | null;
  actionCue: string;
  configKey: string;
  icon: IconComponent;
  opensInNewTab: boolean;
}

const COLLABORATION_PILLARS = [
  {
    title: 'Awareness Campaigns',
    description: 'Storytelling, May Awareness Month & World Lupus Day.',
    icon: Megaphone,
  },
  {
    title: 'Healthcare & Advocacy',
    description: 'Clinicians, educators & patient voices.',
    icon: HeartHandshake,
  },
  {
    title: 'Brands & Sponsors',
    description: 'Purpose-led sponsorships & community support.',
    icon: Handshake,
  },
  {
    title: 'Events & Media',
    description: 'Panels, interviews, podcasts & talks.',
    icon: Mic,
  },
] as const;

export function CollaborateSection() {
  const socialChannels: SocialChannel[] = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: siteConfig.contact.whatsapp,
      href: getWhatsAppHref(),
      actionCue: 'Chat on WhatsApp',
      configKey: 'siteConfig.contact.whatsapp',
      icon: WhatsAppIcon,
      opensInNewTab: true,
    },
    {
      id: 'email',
      label: 'Email',
      value: siteConfig.contact.email,
      href: getEmailHref(),
      actionCue: 'Send an email',
      configKey: 'siteConfig.contact.email',
      icon: Mail,
      opensInNewTab: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: siteConfig.contact.instagram,
      href: getSocialHref(siteConfig.contact.instagram),
      actionCue: 'Connect on Instagram',
      configKey: 'siteConfig.contact.instagram',
      icon: InstagramIcon,
      opensInNewTab: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      value: siteConfig.contact.tiktok,
      href: getSocialHref(siteConfig.contact.tiktok),
      actionCue: 'Connect on TikTok',
      configKey: 'siteConfig.contact.tiktok',
      icon: TikTokIcon,
      opensInNewTab: true,
    },
  ];

  return (
    <section
      id="collaborate"
      className="bg-[#F3ECFC]/52 py-16 md:py-24"
      aria-labelledby="collaborate-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Card className="grid gap-0 overflow-hidden rounded-[24px] border-[#DDD2EC] bg-white py-0 shadow-[var(--shadow-plum-md)] lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Panel — Merged Connect & Collaborate Invitation + Social Contacts */}
          <div className="relative flex flex-col justify-between gap-7 p-7 sm:p-10 md:p-12">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#44206B] via-[#7442AB] to-[#C7B1E6] lg:hidden"
            />

            <div className="flex flex-col items-start gap-4">
              <Badge
                variant="secondary"
                className="border border-[#E3D6F5] bg-[#F3ECFC] px-3.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#44206B]"
              >
                Let&apos;s Connect &middot; Partnerships &amp; Advocacy
              </Badge>

              <h2
                id="collaborate-heading"
                className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium leading-[1.14] tracking-[-0.02em] text-[#1E102F]"
              >
                Connect &amp; Collaborate
              </h2>

              <p className="max-w-[54ch] text-[clamp(1.03125rem,1.25vw,1.125rem)] font-medium leading-[1.6] text-[#2D1647]">
                Have a question, an idea or want to work together? I&apos;d love
                to hear from you.
              </p>

              <p className="max-w-[54ch] text-[clamp(1rem,1.15vw,1.0625rem)] leading-[1.7] text-[#4E425F]">
                Individuals, healthcare professionals, organisations, brands,
                and potential sponsors are warmly invited to reach out on
                WhatsApp, by email, or on Instagram and TikTok for
                collaborations, partnerships, and lupus awareness initiatives.
              </p>
            </div>

            <ul
              className="grid auto-rows-fr gap-3.5 pt-1 sm:grid-cols-2"
              role="list"
            >
              {socialChannels.map((channel) => {
                const Icon = channel.icon;
                const placeholder = isPlaceholder(channel.value);
                const isConfigured = channel.href !== null;
                const notice = placeholder
                  ? `${channel.label} isn't added yet — update ${channel.configKey} in src/config/site.ts.`
                  : `Please double-check the format of ${channel.configKey} in src/config/site.ts.`;

                const cardClasses = cn(
                  'group flex min-h-20 h-full w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-[#5B2C8E] focus-visible:outline-offset-[3px]',
                  isConfigured
                    ? 'border-[#DDD2EC] bg-[#FAF7FE] hover:-translate-y-0.5 hover:border-[#A480CF] hover:bg-white hover:shadow-[var(--shadow-plum-sm)]'
                    : 'cursor-pointer border-dashed border-[#7D6D94] bg-[#FAF7FE]/85 hover:-translate-y-0.5 hover:bg-white hover:shadow-[var(--shadow-plum-sm)]'
                );

                const content = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#2D1647] text-white shadow-[var(--shadow-plum-sm)] transition-colors duration-200 group-hover:bg-[#44206B]">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-[#685B7B]">
                        {channel.label}
                      </span>
                      <span
                        className={cn(
                          'mt-0.5 block text-[1rem] font-semibold leading-snug',
                          placeholder ? 'text-[#4E425F]' : 'text-[#1E102F]'
                        )}
                      >
                        {placeholder ? channel.label : channel.actionCue}
                      </span>
                    </span>

                    {isConfigured && (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-[#44206B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    )}
                  </>
                );

                return (
                  <li key={channel.id} className="flex min-w-0">
                    {isConfigured ? (
                      <a
                        href={channel.href!}
                        target={channel.opensInNewTab ? '_blank' : undefined}
                        rel={
                          channel.opensInNewTab ? 'noopener noreferrer' : undefined
                        }
                        aria-label={`${channel.actionCue}${
                          channel.opensInNewTab ? ' (opens in a new tab)' : ''
                        }`}
                        className={cardClasses}
                      >
                        {content}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toast.info(notice)}
                        aria-label={`Ready to update ${channel.label}`}
                        className={cardClasses}
                      >
                        {content}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Panel — Vivid Deep-Plum Partnership Areas */}
          <div
            data-surface="dark"
            className="relative flex flex-col justify-center gap-6 overflow-hidden border-t border-[#A480CF]/25 bg-gradient-to-br from-[#2D1647] via-[#3A1B5C] to-[#44206B] p-7 text-white sm:p-10 md:p-12 lg:border-t-0 lg:border-l"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-[radial-gradient(circle,rgb(199_177_230_/_0.22)_0%,transparent_70%)] forced-colors:hidden"
            />

            <p className="relative text-xs font-semibold uppercase tracking-[0.12em] text-[#C7B1E6]">
              Ways We Can Partner
            </p>

            <ul className="relative grid gap-5" role="list">
              {COLLABORATION_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.title} className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#C7B1E6]/25 bg-white/10 text-[#E3D6F5]">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="font-display text-[1.0625rem] font-medium leading-snug text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#E3D6F5]">
                        {pillar.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Card>
      </div>
    </section>
  );
}

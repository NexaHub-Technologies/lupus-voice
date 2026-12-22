import type { ComponentType, SVGProps } from 'react';
import {
  ArrowUpRight,
  Globe,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XIcon,
} from '@/components/SocialIcons';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  getMailtoHref,
  getSocialHref,
  getTelHref,
  siteConfig,
  type PartnerSocialPlatform,
} from '@/config/site';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const PARTNER_SOCIAL_ICONS: Record<PartnerSocialPlatform, IconComponent> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  whatsapp: WhatsAppIcon,
};

const CONTACT_ROW_CLASSES =
  'group flex h-full min-h-16 items-center gap-3 rounded-2xl border border-[#E3D6F5] bg-[#FAF7FE] px-4 py-3.5 transition-colors duration-200 hover:border-[#A480CF] hover:bg-white focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-[#5B2C8E]';

const SOCIAL_PILL_CLASSES =
  'group inline-flex min-h-12 items-center gap-2 rounded-full border border-[#DDD2EC] bg-[#FAF7FE] px-4 py-2.5 text-sm font-semibold text-[#2D1647] transition-colors duration-200 hover:border-[#A480CF] hover:bg-white hover:text-[#1E102F] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-[#5B2C8E]';

export function PartnerSection() {
  const { partner } = siteConfig;
  const websiteHref = getSocialHref(partner.website);
  const emailHref = getMailtoHref(partner.email);
  const phoneHref = getTelHref(partner.phone);
  const [emailLocalPart, emailDomain] = partner.email.split('@');

  const socialLinks = partner.socials
    .map((social) => ({
      ...social,
      href: getSocialHref(social.href),
    }))
    .filter(
      (social): social is (typeof partner.socials)[number] & { href: string } =>
        social.href !== null
    );

  return (
    <section
      id="partner"
      tabIndex={-1}
      className="relative bg-white/62 py-16 md:py-24"
      aria-labelledby="partner-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <Badge
            variant="secondary"
            className="inline-flex items-center gap-1.5 border border-[#E3D6F5] bg-[#F3ECFC] px-3.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#44206B]"
          >
            <HeartHandshake aria-hidden="true" />
            Our Official Collaboration Partner
          </Badge>

          <h2
            id="partner-heading"
            className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium leading-[1.16] tracking-[-0.02em] text-[#1E102F]"
          >
            {partner.name}
          </h2>

          <div className="mt-1 flex max-w-2xl flex-col gap-4">
            <p className="text-[clamp(1.0625rem,1.35vw,1.1875rem)] font-medium leading-[1.68] text-[#2D1647]">
              The Lupus Voice is proud to partner with Mablevi Lupus Foundation
              in promoting lupus awareness, amplifying patient voices and
              empowering the lupus community.
            </p>
            <p className="text-[1.0625rem] leading-[1.72] text-[#4E425F]">
              We believe in creating awareness, sharing experiences and building
              a community where people living with lupus feel heard and
              supported.
            </p>
          </div>
        </div>

        <Card className="mt-10 grid gap-0 overflow-hidden rounded-[24px] border-[#DDD2EC] bg-white py-0 shadow-[var(--shadow-plum-md)] md:mt-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          {/* Logo Showcase Panel */}
          <div className="relative flex flex-col items-center justify-center gap-6 overflow-hidden border-b border-[#E3D6F5] bg-gradient-to-br from-[#F3ECFC] via-[#FAF7FE] to-[#EDE2FB] p-6 sm:p-9 lg:border-r lg:border-b-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-20 size-64 rounded-full bg-[radial-gradient(circle,rgb(199_177_230_/_0.38)_0%,transparent_70%)] forced-colors:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-24 size-56 rounded-full bg-[radial-gradient(circle,rgb(164_128_207_/_0.24)_0%,transparent_70%)] forced-colors:hidden"
            />

            <figure className="relative flex w-full max-w-[19rem] items-center justify-center rounded-[24px] border border-[#E3D6F5] bg-white p-5 shadow-[var(--shadow-plum-md)] sm:p-6">
              <img
                src={partner.logo.src}
                width={partner.logo.width}
                height={partner.logo.height}
                loading="lazy"
                decoding="async"
                alt={partner.logo.alt}
                className="h-auto w-full max-w-[15rem] object-contain"
              />
            </figure>

            {websiteHref && (
              <div className="relative flex flex-col items-center gap-2">
                <a
                  href={websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit the ${partner.name} official website (opens in a new tab)`}
                  className="group inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-full bg-[#44206B] px-5 py-3 text-center text-sm font-semibold text-white shadow-[var(--shadow-plum-sm)] transition-colors duration-200 hover:bg-[#5B2C8E] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-[#5B2C8E]"
                >
                  <Globe aria-hidden="true" className="size-4 shrink-0" />
                  Visit official website
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </a>
                <p className="text-xs font-medium tracking-wide text-[#685B7B]">
                  mablevilupusfoundation.com
                </p>
              </div>
            )}
          </div>

          {/* Contact & Official Links Panel */}
          <div className="flex flex-col justify-center gap-7 p-7 sm:p-9 md:p-10">
            <div className="grid gap-3.5">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-[#5B2C8E] uppercase">
                Contact Mablevi Lupus Foundation
              </h3>

              <ul role="list" className="grid gap-3">
                {emailHref && (
                  <li className="min-w-0">
                    <a href={emailHref} className={CONTACT_ROW_CLASSES}>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F3ECFC] text-[#44206B] transition-colors duration-200 group-hover:bg-[#E3D6F5]">
                        <Mail aria-hidden="true" className="size-[1.125rem]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.7rem] font-semibold tracking-[0.09em] text-[#685B7B] uppercase">
                          Email
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug font-semibold text-[#1E102F] [overflow-wrap:anywhere]">
                          {emailDomain ? (
                            <>
                              {emailLocalPart}@<wbr />
                              {emailDomain}
                            </>
                          ) : (
                            partner.email
                          )}
                        </span>
                      </span>
                    </a>
                  </li>
                )}

                {phoneHref && (
                  <li className="min-w-0">
                    <a href={phoneHref} className={CONTACT_ROW_CLASSES}>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F3ECFC] text-[#44206B] transition-colors duration-200 group-hover:bg-[#E3D6F5]">
                        <Phone aria-hidden="true" className="size-[1.125rem]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.7rem] font-semibold tracking-[0.09em] text-[#685B7B] uppercase">
                          Phone
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug font-semibold text-[#1E102F]">
                          {partner.phone}
                        </span>
                      </span>
                    </a>
                  </li>
                )}

                <li className="min-w-0">
                  <div className="flex h-full items-start gap-3 rounded-2xl border border-[#E3D6F5] bg-[#FAF7FE] px-4 py-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F3ECFC] text-[#44206B]">
                      <MapPin
                        aria-hidden="true"
                        className="size-[1.125rem]"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.7rem] font-semibold tracking-[0.09em] text-[#685B7B] uppercase">
                        Address
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug font-semibold text-[#1E102F]">
                        {partner.address}
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {socialLinks.length > 0 && (
              <div className="grid gap-3.5 border-t border-[#E3D6F5] pt-6">
                <h3 className="text-xs font-semibold tracking-[0.12em] text-[#5B2C8E] uppercase">
                  Official Links &amp; Community
                </h3>

                <ul role="list" className="flex flex-wrap gap-2.5">
                  {socialLinks.map((social) => {
                    const Icon = PARTNER_SOCIAL_ICONS[social.platform];
                    return (
                      <li key={social.platform} className="min-w-0">
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.label} — ${partner.shortName} (opens in a new tab)`}
                          className={SOCIAL_PILL_CLASSES}
                        >
                          <Icon
                            aria-hidden="true"
                            className="size-4 shrink-0 text-[#44206B]"
                          />
                          {social.label}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-[#685B7B] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}

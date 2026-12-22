import { ArrowDownLeft, MessageCircle, Moon, PenLine, Sun } from 'lucide-react';
import { ProfileData } from '../types/profile';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

interface HeroProps {
  profile: ProfileData;
  isDark: boolean;
  isOwner: boolean;
  onToggleTheme: () => void;
  onOpenEditor: () => void;
}

export function Hero({
  profile,
  isDark,
  isOwner,
  onToggleTheme,
  onOpenEditor,
}: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 md:pt-18 md:pb-24"
    >
      {/* Subtle architectural grid & directional cobalt studio glow */}
      <div
        className="pointer-events-none absolute inset-0 hero-grid-surface"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hero-radial-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F6F6F4] dark:from-[#070709] to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Two-column balanced split hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2 md:py-4">
            <div>
              <p className="text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] flex flex-wrap items-center gap-2.5">
                <span className="text-[#2563EB] dark:text-[#60A5FA]">{profile.roleTitle}</span>
                <span aria-hidden="true" className="text-[#A1A1AA] dark:text-[#3F3F46]">·</span>
                <span>{profile.location}</span>
              </p>

              <h1 className="mt-7 font-display font-bold text-[#0E0E10] dark:text-white tracking-tight leading-[1.18] text-[clamp(2.35rem,4.6vw,4rem)] max-w-2xl">
                {profile.headline}
              </h1>

              <p className="mt-7 text-base md:text-lg leading-[1.85] text-[#3F3F46] dark:text-[#A1A1AA] max-w-[58ch]">
                {profile.leadBio}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-7 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  <span>تصفح الأعمال المختارة</span>
                  <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
                </a>

                {isOwner ? (
                  <button
                    type="button"
                    onClick={onOpenEditor}
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium text-[#18181B] dark:text-[#F4F4F5] bg-white dark:bg-[#111115] border border-[#D4D4D8] dark:border-[#27272E] hover:border-[#111111] dark:hover:border-[#52525B] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <PenLine className="w-4 h-4" aria-hidden="true" />
                    <span>تعديل الملف</span>
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
                  className="inline-flex items-center justify-center gap-2 h-12 px-4 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white bg-white/70 dark:bg-[#111115]/80 border border-[#E4E4E7] dark:border-[#27272E] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                >
                  {isDark ? (
                    <>
                      <Sun className="w-4 h-4" aria-hidden="true" />
                      <span>فاتح</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4" aria-hidden="true" />
                      <span>داكن</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#E4E4E7] dark:border-[#1E1E24] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              <span>{profile.availability}</span>
              <span aria-hidden="true" className="text-[#A1A1AA] dark:text-[#3F3F46]">·</span>
              <a
                href={buildWhatsAppUrl(
                  profile.phone,
                  `مرحباً ${profile.name}، تواصلت معك عبر ملفك الشخصي.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#16A34A] dark:text-[#4ADE80] hover:underline whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>واتساب</span>
              </a>
              <span aria-hidden="true" className="text-[#A1A1AA] dark:text-[#3F3F46]">·</span>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[13px] text-[#0E0E10] dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                dir="ltr"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {/* Tech Showcase Graphic */}
          <div className="lg:col-span-5 flex items-center">
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#08111E] border border-[#E4E4E7] dark:border-[#222228]">
              <SafeImage
                src={profile.portraitUrl}
                alt={`تصميم تقني لـ ${profile.name}`}
                fallbackTitle={profile.name}
                fallbackSubtitle={profile.roleTitle}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Bento highlights strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl bg-white dark:bg-[#101014] border border-[#E4E4E7] dark:border-[#1E1E24] p-6 transition-colors duration-200 hover:border-[#2563EB]/40 dark:hover:border-[#3B82F6]/45"
            >
              <span className="block font-display font-bold text-3xl md:text-4xl text-[#0E0E10] dark:text-white tabular-nums tracking-tight">
                {stat.value}
              </span>
              <span className="mt-2 block text-xs md:text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

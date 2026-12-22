import { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { ProfileData } from '../types/profile';

interface AboutProps {
  profile: ProfileData;
}

export function About({ profile }: AboutProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="about"
      className="py-16 md:py-24 border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Concise About overview */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
              من أنا
            </p>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-[#0E0E10] dark:text-white leading-[1.28] tracking-tight">
              {profile.aboutHeading}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#3F3F46] dark:text-[#A1A1AA] max-w-[54ch]">
              {profile.aboutParagraphs[0]}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {profile.principles.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#F6F6F4] dark:bg-[#111116] border border-[#E4E4E7] dark:border-[#1E1E24] p-4"
                >
                  <h3 className="font-display text-sm font-semibold text-[#0E0E10] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact dossier card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#F6F6F4] dark:bg-[#111116] border border-[#E4E4E7] dark:border-[#1E1E24] p-6 space-y-3.5 text-sm">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E4E4E7] dark:border-[#1E1E24]">
                <span className="text-[#71717A]">الاسم</span>
                <span className="font-medium text-[#0E0E10] dark:text-white">
                  {profile.name}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E4E4E7] dark:border-[#1E1E24]">
                <span className="text-[#71717A]">التخصص</span>
                <span className="font-medium text-[#0E0E10] dark:text-white text-left">
                  {profile.roleTitle}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E4E4E7] dark:border-[#1E1E24]">
                <span className="text-[#71717A]">واتساب</span>
                <span
                  dir="ltr"
                  className="font-mono text-[13px] text-[#0E0E10] dark:text-white tabular-nums"
                >
                  {profile.phone}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#71717A]">البريد</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 font-mono text-[13px] text-[#0E0E10] dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors cursor-pointer rounded"
                >
                  <span dir="ltr">{profile.email}</span>
                  {copied ? (
                    <Check className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#71717A]" aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="pt-3 border-t border-[#E4E4E7] dark:border-[#1E1E24] no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-xl bg-white dark:bg-[#17171E] border border-[#D4D4D8] dark:border-[#27272E] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-xs font-semibold text-[#0E0E10] dark:text-white transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>حفظ السيرة الذاتية (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

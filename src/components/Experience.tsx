import { ExperienceItem } from '../types/profile';

interface ExperienceProps {
  experience: ExperienceItem[];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-[#F6F6F4] dark:bg-[#070709]"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        <div className="max-w-xl pb-12">
          <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
            الخبرات والمسيرة
          </p>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-[#0E0E10] dark:text-white tracking-tight">
            محطات مهنية شكلت خبرتي
          </h2>
        </div>

        <div className="space-y-4">
          {experience.map((item, index) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white dark:bg-[#101014] border border-[#E4E4E7] dark:border-[#1E1E24] hover:border-[#2563EB]/40 dark:hover:border-[#3B82F6]/45 p-7 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start transition-colors duration-200"
            >
              <div className="md:col-span-3 flex items-center gap-3 md:flex-col md:items-start md:gap-1.5">
                <span className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="font-mono text-sm text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
                  {item.period}
                </p>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-lg font-semibold text-[#0E0E10] dark:text-white">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA] flex flex-wrap items-center gap-2">
                  <span>{item.organization}</span>
                  <span aria-hidden="true" className="text-[#A1A1AA] dark:text-[#3F3F46]">·</span>
                  <span>{item.location}</span>
                </p>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm md:text-[15px] leading-[1.85] text-[#3F3F46] dark:text-[#A1A1AA]">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

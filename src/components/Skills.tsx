import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SkillCategory, SkillItem } from '../types/profile';

interface SkillsProps {
  skills: SkillItem[];
}

const FILTER_OPTIONS: Array<'الكل' | SkillCategory> = [
  'الكل',
  'التصميم وتطوير الويب',
  'الأطر والتقنيات',
  'لغات البرمجة',
  'قواعد البيانات',
];

export function Skills({ skills }: SkillsProps) {
  const [selectedCategory, setSelectedCategory] = useState<'الكل' | SkillCategory>('الكل');
  const [query, setQuery] = useState('');

  const filteredSkills = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return skills.filter((skill) => {
      const matchesCategory =
        selectedCategory === 'الكل' || skill.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        skill.name.toLowerCase().includes(normalizedQuery) ||
        skill.summary.toLowerCase().includes(normalizedQuery) ||
        skill.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [skills, selectedCategory, query]);

  return (
    <section
      id="skills"
      className="py-20 md:py-28 border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-[#F6F6F4] dark:bg-[#070709]"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
          <div>
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
              المهارات والقدرات
            </p>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-[#0E0E10] dark:text-white tracking-tight">
              أدواتي ومجالات إتقاني
            </h2>
            <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A1AA] tabular-nums">
              {filteredSkills.length}{' '}
              {filteredSkills.length === 1
                ? 'مهارة معروضة'
                : filteredSkills.length === 2
                  ? 'مهارتان معروضتان'
                  : 'مهارات معروضة'}
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-80 no-print">
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن مهارة (مثل Flutter أو Python)"
              aria-label="البحث في المهارات"
              className="w-full h-11 pr-10 pl-9 rounded-xl bg-white dark:bg-[#111115] border border-[#E4E4E7] dark:border-[#222228] text-sm text-[#0E0E10] dark:text-white placeholder:text-[#A1A1AA] dark:placeholder:text-[#52525B] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-colors"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-[#71717A] hover:text-[#0E0E10] dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Interactive segmented filter control */}
        <div className="pb-10 overflow-x-auto no-print">
          <div
            role="tablist"
            aria-label="تصفية المهارات حسب المجال"
            className="inline-flex items-center gap-1 p-1 bg-[#E9E9E6] dark:bg-[#111115] border border-transparent dark:border-[#222228] rounded-xl"
          >
            {FILTER_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 h-9 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                    active
                      ? 'bg-white dark:bg-[#2563EB] text-[#0E0E10] dark:text-white shadow-xs'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact modern Bento grid of skill cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill) => (
            <article
              key={skill.id}
              className="group rounded-2xl bg-white dark:bg-[#101014] border border-[#E4E4E7] dark:border-[#1E1E24] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0E0E10] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#71717A]">{skill.category}</p>
                </div>
                <span className="text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] shrink-0">
                  {skill.levelLabel}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F4F4F5] dark:border-[#1A1A20]">
                <span className="text-xs text-[#71717A] tabular-nums">
                  {skill.years} {skill.years === 1 ? 'سنة' : skill.years === 2 ? 'سنتان' : 'سنوات'}
                </span>
                <div
                  className="flex items-center gap-1"
                  aria-label={`مستوى الإتقان: ${skill.level} من 5`}
                >
                  {[1, 2, 3, 4, 5].map((segment) => (
                    <span
                      key={segment}
                      className={`block h-1.5 w-3.5 rounded-full transition-colors ${
                        segment <= skill.level
                          ? 'bg-[#2563EB] dark:bg-[#3B82F6]'
                          : 'bg-[#E4E4E7] dark:bg-[#27272E]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredSkills.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-[#71717A] dark:text-[#A1A1AA]">
              لم يتم العثور على مهارات مطابقة لبحثك.
            </p>
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('الكل');
                }}
                className="mt-3 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                عرض جميع المهارات
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

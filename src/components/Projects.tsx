import { useMemo, useState } from 'react';
import { ArrowUpLeft } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/profile';
import { SafeImage } from './SafeImage';

interface ProjectsProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ projects, onSelectProject }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<'الكل' | ProjectCategory>('الكل');

  const availableFilters = useMemo(() => {
    const categories = Array.from(new Set(projects.map((p) => p.category)));
    return ['الكل' as const, ...categories];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'الكل') {
      return projects;
    }
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  const featuredProject =
    selectedCategory === 'الكل' && filteredProjects.length > 0
      ? filteredProjects[0]
      : null;

  const secondaryProjects = featuredProject
    ? filteredProjects.slice(1)
    : filteredProjects;

  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
              الأعمال المختارة
            </p>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-[#0E0E10] dark:text-white tracking-tight">
              نماذج من مشاريعي
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="تصفية المشاريع حسب التخصص"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEFED] dark:bg-[#141418] border border-transparent dark:border-[#222228] rounded-xl self-start md:self-auto"
          >
            {availableFilters.map((filter) => {
              const active = selectedCategory === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(filter)}
                  className={`px-4 h-9 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                    active
                      ? 'bg-white dark:bg-[#2563EB] text-[#0E0E10] dark:text-white shadow-xs'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dramatic asymmetric featured showcase card */}
        {featuredProject ? (
          <article className="mb-8">
            <button
              type="button"
              onClick={() => onSelectProject(featuredProject)}
              className="group w-full text-right rounded-3xl overflow-hidden bg-[#F6F6F4] dark:bg-[#111116] border border-[#E4E4E7] dark:border-[#222228] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              <div className="lg:col-span-7 overflow-hidden bg-[#16161B] aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
                <SafeImage
                  src={featuredProject.imageUrl}
                  alt={featuredProject.imageAlt || featuredProject.title}
                  fallbackTitle={featuredProject.title}
                  fallbackSubtitle={featuredProject.category}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    <span className="flex items-center gap-2">
                      <span>{featuredProject.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{featuredProject.year}</span>
                    </span>
                    <span className="font-mono text-[#2563EB] dark:text-[#60A5FA]">01</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl md:text-3xl font-bold text-[#0E0E10] dark:text-white leading-[1.28] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                    {featuredProject.title}
                  </h3>

                  <p className="mt-4 text-sm md:text-[15px] leading-[1.8] text-[#3F3F46] dark:text-[#A1A1AA]">
                    {featuredProject.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#E4E4E7] dark:border-[#1F1F26]">
                    <p className="text-xs text-[#71717A] dark:text-[#71717A]">الأثر المتحقق</p>
                    <p className="mt-1.5 text-sm font-medium text-[#18181B] dark:text-[#E4E4E7] leading-relaxed">
                      {featuredProject.outcome}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] truncate">
                    {featuredProject.tools.join(' · ')}
                  </p>

                  <span className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-[#0E0E10] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors whitespace-nowrap">
                    <span>عرض الدراسة</span>
                    <ArrowUpLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </article>
        ) : null}

        {/* Secondary balanced bento grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            secondaryProjects.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {secondaryProjects.map((project, idx) => {
            const displayIndex = String(featuredProject ? idx + 2 : idx + 1).padStart(2, '0');
            return (
              <article key={project.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group h-full text-right w-full flex flex-col rounded-2xl overflow-hidden bg-[#F6F6F4] dark:bg-[#111116] border border-[#E4E4E7] dark:border-[#222228] hover:border-[#2563EB]/50 dark:hover:border-[#3B82F6]/55 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                >
                  {project.imageUrl ? (
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#16161B]">
                      <SafeImage
                        src={project.imageUrl}
                        alt={project.imageAlt || project.title}
                        fallbackTitle={project.title}
                        fallbackSubtitle={project.category}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    /* Intentional editorial typographic showcase card */
                    <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#0F172A] via-[#111116] to-[#1E293B] text-white p-7 flex flex-col justify-between overflow-hidden">
                      <div className="flex items-center justify-between text-xs text-white/60">
                        <span>{project.category}</span>
                        <span className="font-mono tabular-nums">{displayIndex}</span>
                      </div>

                      <div className="my-auto">
                        <div className="grid grid-cols-4 gap-1.5 max-w-[160px] mb-5" aria-hidden="true">
                          <span className="h-2 rounded-sm bg-[#3B82F6] col-span-2" />
                          <span className="h-2 rounded-sm bg-white/25 col-span-2" />
                          <span className="h-2 rounded-sm bg-white/15" />
                          <span className="h-2 rounded-sm bg-white/35 col-span-3" />
                        </div>
                        <p className="font-display text-xl font-bold leading-snug text-white">
                          {project.title}
                        </p>
                      </div>

                      <p className="text-xs text-white/65 truncate">
                        {project.tools.join(' · ')}
                      </p>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] flex items-center justify-between gap-2">
                        <span>{project.category} · {project.year}</span>
                        <span className="font-mono tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                          {displayIndex}
                        </span>
                      </p>

                      <h3 className="mt-3 font-display text-lg font-semibold text-[#0E0E10] dark:text-white leading-snug group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E4E4E7] dark:border-[#1E1E24] flex items-center justify-between text-xs font-medium text-[#18181B] dark:text-[#E4E4E7]">
                      <span>{project.role}</span>
                      <ArrowUpLeft
                        className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <p className="py-12 text-center text-sm text-[#71717A] dark:text-[#A1A1AA]">
            لا توجد مشاريع في هذا التصنيف حالياً.
          </p>
        ) : null}
      </div>
    </section>
  );
}

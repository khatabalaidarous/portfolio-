import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectItem } from '../types/profile';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#111116] text-[#0E0E10] dark:text-[#F4F4F5] border border-[#E4E4E7] dark:border-[#24242C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside lightbox */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#111116]/95 backdrop-blur-sm border-b border-[#E4E4E7] dark:border-[#1E1E26]">
          <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] flex flex-wrap items-center gap-2 min-w-0">
            <span className="truncate">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">{project.year}</span>
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق عرض المشروع"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0E0E10] dark:text-white hover:bg-[#F4F4F5] dark:hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-10">
          {project.imageUrl ? (
            <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#16161B] border border-[#E4E4E7] dark:border-[#24242C] mb-8">
              <SafeImage
                src={project.imageUrl}
                alt={project.imageAlt || project.title}
                fallbackTitle={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-full rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#14141B] to-[#1E293B] text-white p-8 md:p-12 mb-8">
              <p className="font-mono text-xs text-white/65">{project.year}</p>
              <p className="mt-3 font-display text-3xl font-bold">{project.title}</p>
            </div>
          )}

          <h2
            id="project-modal-title"
            className="font-display text-2xl md:text-3xl font-bold text-[#0E0E10] dark:text-white"
          >
            {project.title}
          </h2>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-y border-[#E4E4E7] dark:border-[#22222A] text-sm">
            <div>
              <p className="text-xs text-[#71717A]">الدور</p>
              <p className="mt-1 font-medium text-[#0E0E10] dark:text-white">{project.role}</p>
            </div>
            <div>
              <p className="text-xs text-[#71717A]">الجهة / العميل</p>
              <p className="mt-1 font-medium text-[#0E0E10] dark:text-white">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-[#71717A]">الأدوات والتقنيات</p>
              <p className="mt-1 font-medium text-[#0E0E10] dark:text-white">
                {project.tools.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7">
              <h3 className="font-display text-base font-semibold text-[#0E0E10] dark:text-white">
                نظرة عامة على العمل
              </h3>
              <p className="mt-3 text-sm md:text-base leading-[1.85] text-[#3F3F46] dark:text-[#A1A1AA]">
                {project.details}
              </p>
            </div>
            <div className="md:col-span-5">
              <h3 className="font-display text-base font-semibold text-[#0E0E10] dark:text-white">
                النتيجة والأثر
              </h3>
              <p className="mt-3 text-sm md:text-base leading-[1.85] text-[#3F3F46] dark:text-[#A1A1AA]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E4E4E7] dark:border-[#22222A] flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="h-11 px-6 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

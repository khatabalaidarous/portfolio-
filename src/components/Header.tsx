import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  brandName: string;
}

const NAV_LINKS = [
  { href: '#about', label: 'من أنا' },
  { href: '#skills', label: 'المهارات' },
  { href: '#projects', label: 'الأعمال' },
  { href: '#experience', label: 'الخبرات' },
];

export function Header({ brandName }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F6F4]/85 dark:bg-[#070709]/80 backdrop-blur-md border-b border-[#E4E4E7] dark:border-[#1E1E24] transition-colors duration-200">
      <div className="mx-auto max-w-[1220px] px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#0E0E10] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] rounded-sm"
        >
          {brandName}
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0E0E10] dark:hover:text-white transition-colors duration-150 border-b border-transparent hover:border-[#2563EB] dark:hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            تواصل معي
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0E0E10] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div className="md:hidden border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0D0D10] px-6 py-4">
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center h-11 text-base font-medium text-[#27272A] dark:text-[#E4E4E7] hover:text-[#2563EB] dark:hover:text-[#60A5FA] border-b border-[#F4F4F5] dark:border-[#1E1E24] last:border-b-0 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center h-11 px-5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap"
            >
              تواصل معي
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

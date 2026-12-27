import { ChevronRight } from 'lucide-react';
import type { PageId } from '../data/nav';

interface BreadcrumbsProps {
  lang: 'en' | 'he';
  currentLabel: string;
  onNavigate: (page: PageId) => void;
}

export function Breadcrumbs({ lang, currentLabel, onNavigate }: BreadcrumbsProps) {
  return (
    <nav aria-label={lang === 'en' ? 'Breadcrumb' : 'פירורי לחם'} className="text-xs sm:text-sm">
      <ol className="flex items-center gap-1.5 text-[#655548]">
        <li>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-semibold hover:text-[#C86D2D] transition-colors"
          >
            {lang === 'en' ? 'Home' : 'בית'}
          </button>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180 opacity-60" />
        </li>
        <li aria-current="page" className="font-bold text-[#1F1B17]">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}

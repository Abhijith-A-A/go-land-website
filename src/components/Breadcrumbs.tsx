import { ChevronRight } from 'lucide-react';
import type { PageId } from '../data/nav';

interface BreadcrumbsProps {
  lang: 'en' | 'he';
  currentLabel: string;
  onNavigate: (page: PageId) => void;
}

export function Breadcrumbs({ lang, currentLabel, onNavigate }: BreadcrumbsProps) {
  return (
    <nav aria-label={lang === 'en' ? 'Breadcrumb' : 'מיקום באתר'} className="mb-4">
      <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted">
        <li>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="min-h-11 inline-flex items-center hover:text-ink underline-offset-4 hover:underline"
          >
            {lang === 'en' ? 'Home' : 'בית'}
          </button>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-4 w-4 rtl:-scale-x-100" />
        </li>
        <li aria-current="page" className="font-bold text-ink">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}

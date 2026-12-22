import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface InquiryFormProps {
  lang: 'en' | 'he';
  variant: 'party' | 'contact';
}

export function InquiryForm({ lang, variant }: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[24px] bg-[#2E4D36] p-6 text-[#F7F1E5] flex items-start gap-3">
        <CheckCircle2 className="h-6 w-6 text-[#D9A441] shrink-0 mt-0.5" />
        <div>
          <h3 className="font-display text-lg font-bold text-[#F7F1E5]">
            {lang === 'en' ? 'Request received!' : 'הפנייה התקבלה!'}
          </h3>
          <p className="mt-1 text-sm text-[#F7F1E5]/90">
            {lang === 'en'
              ? `Thanks, ${name}. This demo form is ready to connect to ${siteConfig.contact.email}.`
              : `תודה, ${name}. טופס הדגמה זה מוכן לחיבור אל ${siteConfig.contact.email}.`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] bg-[#EDE2CE] border border-[#5A3D28]/15 p-5 sm:p-6 space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? 'Name' : 'שם'}
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
          />
        </label>
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? 'Phone' : 'טלפון'}
          <input
            required
            type="tel"
            className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
          />
        </label>
      </div>

      {variant === 'contact' ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-[#1F1B17]">
            {lang === 'en' ? 'Email' : 'אימייל'}
            <input
              required
              type="email"
              className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
            />
          </label>
          <label className="block text-sm font-semibold text-[#1F1B17]">
            {lang === 'en' ? 'Preferred date' : 'תאריך מועדף'}
            <input
              type="date"
              className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
            />
          </label>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm font-semibold text-[#1F1B17]">
            {lang === 'en' ? 'Type of party' : 'סוג האירוע'}
            <select
              className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3 text-base text-[#1F1B17]"
            >
              <option>{lang === 'en' ? 'Birthday Party' : 'יום הולדת'}</option>
              <option>{lang === 'en' ? 'Bar / Bat Mitzvah' : 'בר / בת מצווה'}</option>
            </select>
          </label>
          <label className="block text-sm font-semibold text-[#1F1B17]">
            {lang === 'en' ? 'Date' : 'תאריך'}
            <input
              type="date"
              className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
            />
          </label>
          <label className="block text-sm font-semibold text-[#1F1B17]">
            {lang === 'en' ? 'Number of children' : 'מספר ילדים'}
            <input
              type="number"
              min="5"
              max="100"
              defaultValue={20}
              className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 px-3.5 text-base text-[#1F1B17]"
            />
          </label>
        </div>
      )}

      {variant === 'contact' && (
        <label className="block text-sm font-semibold text-[#1F1B17]">
          {lang === 'en' ? "What you're planning" : 'מה אתם מתכננים'}
          <textarea
            rows={3}
            className="mt-1.5 w-full rounded-xl bg-[#F7F1E5] border border-[#5A3D28]/20 p-3.5 text-base text-[#1F1B17]"
          />
        </label>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <button
          type="submit"
          className="pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C86D2D] px-7 text-sm font-bold text-[#F7F1E5] hover:bg-[#A6551E]"
        >
          <Send className="h-4 w-4" />
          {variant === 'party'
            ? lang === 'en'
              ? 'Check a Date'
              : 'בדיקת תאריך'
            : lang === 'en'
              ? 'Send Message'
              : 'שליחת הודעה'}
        </button>
        <span className="text-xs text-[#655548]">
          {lang === 'en'
            ? `Sends to ${siteConfig.contact.email}`
            : `נשלח אל ${siteConfig.contact.email}`}
        </span>
      </div>
    </form>
  );
}

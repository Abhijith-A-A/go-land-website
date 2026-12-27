import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from 'react';
import { AlertCircle } from 'lucide-react';

interface FieldBaseProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  dark?: boolean;
}

export interface InputFieldProps
  extends FieldBaseProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {}

/**
 * Accessible input field with format hint ABOVE input (modern-web-guidance),
 * icon-paired inline error message, aria-invalid & dynamic aria-describedby.
 */
export function InputField({
  id,
  label,
  hint,
  error,
  dark = false,
  className = '',
  ...rest
}: InputFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className={`block text-sm font-semibold ${dark ? 'text-ink-inverse' : 'text-ink'}`}
      >
        {label}
      </label>
      {hint && (
        <p id={hintId} className={`text-xs ${dark ? 'text-ink-inverse-muted' : 'text-muted'}`}>
          {hint}
        </p>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full min-h-12 rounded-md bg-elevated px-4 text-ink border transition-colors ${
          error ? 'border-error' : 'border-field'
        } ${className}`}
        {...rest}
      />
      {error && (
        <p
          id={errId}
          className={`flex items-center gap-1 text-xs font-semibold pt-1 ${
            dark ? 'text-(--state-error-on-dark)' : 'text-error'
          }`}
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export interface SelectFieldProps
  extends FieldBaseProps,
    Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  children: ReactNode;
}

export function SelectField({
  id,
  label,
  hint,
  error,
  dark = false,
  className = '',
  children,
  ...rest
}: SelectFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className={`block text-sm font-semibold ${dark ? 'text-ink-inverse' : 'text-ink'}`}
      >
        {label}
      </label>
      {hint && (
        <p id={hintId} className={`text-xs ${dark ? 'text-ink-inverse-muted' : 'text-muted'}`}>
          {hint}
        </p>
      )}
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full min-h-12 rounded-md bg-elevated px-4 text-ink border transition-colors ${
          error ? 'border-error' : 'border-field'
        } ${className}`}
        {...rest}
      >
        {children}
      </select>
      {error && (
        <p
          id={errId}
          className={`flex items-center gap-1 text-xs font-semibold pt-1 ${
            dark ? 'text-(--state-error-on-dark)' : 'text-error'
          }`}
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export interface TextareaFieldProps
  extends FieldBaseProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {}

export function TextareaField({
  id,
  label,
  hint,
  error,
  dark = false,
  className = '',
  ...rest
}: TextareaFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className={`block text-sm font-semibold ${dark ? 'text-ink-inverse' : 'text-ink'}`}
      >
        {label}
      </label>
      {hint && (
        <p id={hintId} className={`text-xs ${dark ? 'text-ink-inverse-muted' : 'text-muted'}`}>
          {hint}
        </p>
      )}
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full rounded-md bg-elevated p-4 text-ink border transition-colors ${
          error ? 'border-error' : 'border-field'
        } ${className}`}
        {...rest}
      />
      {error && (
        <p
          id={errId}
          className={`flex items-center gap-1 text-xs font-semibold pt-1 ${
            dark ? 'text-(--state-error-on-dark)' : 'text-error'
          }`}
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

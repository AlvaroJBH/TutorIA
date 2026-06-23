import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  hideLabel?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, helper, leftIcon, rightSlot, hideLabel, className = '', id, ...rest },
  ref,
) {
  const inputId = id ?? rest.name ?? `input-${Math.random().toString(36).slice(2, 8)}`;
  const describedBy = error
    ? `${inputId}-err`
    : helper
      ? `${inputId}-help`
      : undefined;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className={`field-label ${hideLabel ? 'sr-only' : ''}`}
        >
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={[
            'field-input',
            leftIcon ? 'pl-10' : '',
            rightSlot ? 'pr-10' : '',
            error ? 'border-risk-high focus:border-risk-high focus:ring-risk-high/25' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...rest}
        />
        {rightSlot && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2">{rightSlot}</span>
        )}
      </div>
      {error ? (
        <p id={`${inputId}-err`} className="field-error" role="alert">
          {error}
        </p>
      ) : helper ? (
        <p id={`${inputId}-help`} className="field-helper">
          {helper}
        </p>
      ) : null}
    </div>
  );
});

import { forwardRef, useId, type InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  help?: string;
  error?: string;
};

/**
 * Accessible text input. The label is always rendered (no placeholder-only
 * inputs), and error/help text is wired up with aria-describedby.
 */
export const TextInput = forwardRef<HTMLInputElement, Props>(function TextInput(
  { label, help, error, id, ...rest },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpId = help ? `${inputId}-help` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="field">
      <label htmlFor={inputId} className="field-label">
        {label}
      </label>
      <input
        {...rest}
        id={inputId}
        ref={ref}
        className="field-input"
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
      />
      {help && (
        <p id={helpId} className="field-help">
          {help}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

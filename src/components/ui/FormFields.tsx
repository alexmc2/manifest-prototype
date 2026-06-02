import type {
  InputHTMLAttributes,
  JSX,
  LabelHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from 'react';
import { cn } from '../../lib/classNames';

const controlClass =
  'w-full rounded-lg border border-border bg-bg-input px-3.5 py-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-primary/65';

interface FieldProps {
  children: ReactNode;
  className?: string;
}

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
  required?: boolean;
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

export function Field({ children, className }: FieldProps): JSX.Element {
  return <div className={cn('space-y-2', className)}>{children}</div>;
}

export function Label({
  children,
  required,
  ...props
}: LabelProps): JSX.Element {
  return (
    <label
      className="block text-xs font-bold uppercase tracking-wide text-text-secondary"
      {...props}
    >
      {children}
      {required && <span className="text-danger"> *</span>}
    </label>
  );
}

export function Input({ className, ...props }: InputProps): JSX.Element {
  return <input className={cn(controlClass, className)} {...props} />;
}

export function Textarea({
  className,
  rows = 3,
  ...props
}: TextareaProps): JSX.Element {
  return (
    <textarea
      className={cn(controlClass, 'min-h-24 resize-y leading-6', className)}
      rows={rows}
      {...props}
    />
  );
}

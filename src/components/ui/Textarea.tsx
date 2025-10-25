import { forwardRef, TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  fullWidth?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, fullWidth = true, className = '', ...props }, ref) => {
    const widthStyle = fullWidth ? 'w-full' : '';

    return (
      <div className={`${widthStyle}`}>
        <label className="block text-sm font-medium text-white mb-2">
          {label}
          {props.required && <span className="text-primary-300 ml-1">*</span>}
        </label>
        <textarea
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-lg min-h-[120px]
            bg-white/10 backdrop-blur-sm
            border-2 ${error ? 'border-red-400' : 'border-white/20'}
            text-white placeholder-white/50
            focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent
            transition-all duration-200
            resize-vertical
            text-base
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-300 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

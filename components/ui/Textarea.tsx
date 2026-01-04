import React, { useRef, useEffect } from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  autoExpand?: boolean;
  maxCharacters?: number;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  helperText,
  autoExpand = false,
  maxCharacters,
  className = "",
  id,
  value,
  onChange,
  ...props
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
  
  useEffect(() => {
    if (autoExpand && textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value, autoExpand]);
  
  const currentLength = typeof value === "string" ? value.length : 0;
  
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-primary mb-2"
        >
          {label}
        </label>
      )}
      <textarea
        ref={textareaRef}
        id={inputId}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-2 bg-surface border ${
          error ? "border-error" : "border-border"
        } rounded-lg text-primary placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none ${className}`}
        {...props}
      />
      <div className="flex justify-between items-center mt-1">
        <div>
          {error && <p className="text-sm text-error">{error}</p>}
          {helperText && !error && <p className="text-sm text-secondary">{helperText}</p>}
        </div>
        {maxCharacters && (
          <p className={`text-sm ${currentLength > maxCharacters ? "text-error" : "text-secondary"}`}>
            {currentLength}/{maxCharacters}
          </p>
        )}
      </div>
    </div>
  );
};

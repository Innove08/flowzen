import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  size = "sm",
  className = "",
}) => {
  const variants = {
    default: "bg-surface text-secondary border-border",
    success: "bg-success bg-opacity-10 text-success border-success border-opacity-20",
    warning: "bg-yellow-500 bg-opacity-10 text-yellow-500 border-yellow-500 border-opacity-20",
    error: "bg-error bg-opacity-10 text-error border-error border-opacity-20",
    info: "bg-accent bg-opacity-10 text-accent border-accent border-opacity-20",
  };
  
  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };
  
  return (
    <span
      className={`inline-flex items-center font-medium rounded-md border ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
};

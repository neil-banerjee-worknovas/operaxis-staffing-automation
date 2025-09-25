import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary"|"secondary"|"ghost"|"danger";
  size?: "sm"|"md"|"lg";
};

export default function Button({variant="primary", size="md", className="", ...props}: Props){
  const base = "inline-flex items-center justify-center rounded-full font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-600";
  const sizes = {
    sm:"px-3 py-2 text-sm",
    md:"px-5 py-3 text-sm",
    lg:"px-6 py-3.5 text-base"
  };
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 shadow-md hover:shadow-lg",
    secondary: "bg-white text-ink border border-line hover:bg-surface disabled:opacity-50 shadow-sm hover:shadow-md",
    ghost: "bg-transparent text-ink hover:bg-brand-50 disabled:opacity-50",
    danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50"
  } as const;

  return <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props} />;
}

// Export named for compatibility
export { Button };

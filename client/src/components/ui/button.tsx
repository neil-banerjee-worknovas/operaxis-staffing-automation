import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default"|"primary"|"secondary"|"ghost"|"outline"|"destructive"|"link";
  size?: "default"|"sm"|"lg"|"icon";
};

export default function Button({variant="default", size="default", className="", ...props}: Props){
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-500 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    default:     "bg-brand-600 text-white hover:bg-brand-500",
    primary:     "bg-brand-600 text-white hover:bg-brand-500", 
    secondary:   "bg-accent-500 text-ink hover:bg-accent-600",
    ghost:       "bg-transparent text-ink hover:bg-black/5",
    outline:     "border border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white",
    destructive: "bg-red-600 text-white hover:bg-red-500",
    link:        "text-brand-600 underline-offset-4 hover:underline bg-transparent"
  } as const;

  const sizes = {
    default: "h-10 px-4 py-2 rounded-md text-sm",
    sm:      "h-9 px-3 rounded-md text-sm", 
    lg:      "h-11 px-8 rounded-md text-base",
    icon:    "h-10 w-10 rounded-md"
  } as const;

  return <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />;
}

// Export named for compatibility
export { Button };

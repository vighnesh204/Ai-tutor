import React from 'react';
import { cn } from '../../lib/utils';

export function Badge({ children, className, variant = "default", ...props }) {
  const variants = {
    default: "bg-zinc-800 text-zinc-100",
    primary: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

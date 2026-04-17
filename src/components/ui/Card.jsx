import React from 'react';
import { cn } from '../../lib/utils';

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-md text-zinc-100 shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

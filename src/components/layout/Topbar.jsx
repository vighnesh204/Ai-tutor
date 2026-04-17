import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export function Topbar() {
  return (
    <header className="h-16 px-6 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center text-sm text-zinc-400">
        <span className="hover:text-zinc-100 cursor-pointer transition-colors">Workspace</span>
        <span className="mx-2">/</span>
        <span className="text-zinc-100 font-medium tracking-wide">Dashboard</span>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative group hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 group-focus-within:text-indigo-400 transition-colors" />
          <input
            type="text"
            placeholder="Search commands..."
            className="h-9 w-64 rounded-md border border-zinc-800 bg-zinc-900/50 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <kbd className="hidden sm:inline-flex items-center justify-center h-5 px-1.5 rounded border border-zinc-700 bg-zinc-800 text-[10px] font-medium text-zinc-400">
              ⌘K
            </kbd>
          </div>
        </div>
        
        <button className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-zinc-950"></span>
        </button>

        <button className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white hover:border-zinc-500 transition-colors">
          <User size={16} />
        </button>
      </div>
    </header>
  );
}

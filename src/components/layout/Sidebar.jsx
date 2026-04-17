import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, MessageSquareText, FileQuestion, BookOpen, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: MessageSquareText, label: 'Tutor Chat', path: '/chat' },
  { icon: FileQuestion, label: 'Quizzes', path: '/quiz' },
  { icon: BookOpen, label: 'Library', path: '/courses' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      className="h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col relative z-20 shrink-0"
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-zinc-800 shrink-0">
        {!isCollapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-bold text-indigo-500 text-lg tracking-tight whitespace-nowrap"
          >
            Tutor AI
          </motion.span>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors mx-auto shrink-0"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 overflow-x-hidden overflow-y-auto py-6 px-3 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors group",
                isActive
                  ? "bg-indigo-600/10 text-indigo-400 font-medium"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              )
            }
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon size={20} className={cn("shrink-0", isCollapsed && "mx-auto")} />
            {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </motion.aside>
  );
}

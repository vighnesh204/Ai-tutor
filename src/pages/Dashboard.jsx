import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Play, TrendingUp, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const navigate = useNavigate();
  // Dummy sparkline data
  const sparklineSVG = (
    <svg className="w-full h-12 mt-4" viewBox="0 0 100 30" preserveAspectRatio="none">
      <path d="M0 25 Q 10 15, 20 20 T 40 10 T 60 15 T 80 5 T 100 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M0 25 Q 10 15, 20 20 T 40 10 T 60 15 T 80 5 T 100 10 L 100 30 L 0 30 Z" fill="currentColor" fillOpacity="0.1" />
    </svg>
  );

  const topics = [
    { name: "Advanced React Context", progress: 75, lastStudied: "2 hrs ago" },
    { name: "System Design: Microservices", progress: 40, lastStudied: "1 day ago" },
    { name: "PostgreSQL Indexing", progress: 15, lastStudied: "3 days ago" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Dashboard</h1>
          <p className="text-zinc-400 mt-1">Review your learning summary and continue where you left off.</p>
        </div>
        <Button onClick={() => navigate('/chat')} variant="primary" className="shadow-[0_0_15px_rgba(99,102,241,0.4)]">
          <Play size={16} className="mr-2" /> Jump into chat
        </Button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Weekly Mastery', value: '86%', icon: TrendingUp, trend: '+4% this week', color: 'text-indigo-400' },
          { label: 'Active Topics', value: '12', icon: BookOpen, trend: '+2 topics', color: 'text-emerald-400' },
          { label: 'Study Hours', value: '24.5h', icon: Clock, trend: '+3.5h this week', color: 'text-indigo-400' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-6 h-full flex flex-col justify-between group hover:border-zinc-700 transition-colors bg-zinc-900/40 border-zinc-800">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-medium text-zinc-400">{stat.label}</span>
                <span className={`p-2 bg-zinc-800/50 rounded-md ${stat.color}`}>
                  <stat.icon size={18} />
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-zinc-100 tracking-tight">{stat.value}</h3>
                <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                  {stat.trend}
                </p>
                <div className={stat.color}>{sparklineSVG}</div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Topics List */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-zinc-100">Recent Topics</h2>
          <Button variant="ghost" className="text-sm h-8 hover:bg-zinc-800 hover:text-zinc-100" onClick={() => navigate('/quiz')}>Take a Quiz <ChevronRight size={14}/></Button>
        </div>
        <Card className="overflow-hidden border-zinc-800 bg-zinc-900/40">
          <ul className="divide-y divide-zinc-800/50">
            {topics.map((topic, idx) => (
              <li key={idx} className="p-4 sm:p-6 hover:bg-zinc-800/30 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1 w-full">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-zinc-200">{topic.name}</h4>
                    <span className="text-xs text-zinc-500">{topic.lastStudied}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${topic.progress}%` }} />
                    </div>
                    <span className="text-xs text-zinc-400 font-medium w-8">{topic.progress}%</span>
                  </div>
                </div>
                <div className="shrink-0 w-full sm:w-auto mt-2 sm:mt-0 flex">
                  <Button variant="outline" size="sm" className="w-full" onClick={() => navigate('/chat')}>Continue</Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}

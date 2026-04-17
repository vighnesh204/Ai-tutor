import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Zap, Brain, Target, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 overflow-hidden relative selection:bg-indigo-500/30">
      {/* Mesh Gradient Background using Tailwind standard classes */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950 to-zinc-950 pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto px-6 py-24 flex flex-col items-center">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl space-y-8 mb-24"
        >
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
            <Zap size={14} className="mr-2" /> Adaptive Engine v2.0 Live
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Learn anything, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-600">tailored to you.</span>
          </h1>
          <p className="text-xl text-zinc-400 pb-2">
            A personalized, RAG-powered tutor that adapts to your learning style. Drop any syllabus, and start mastering topics at double the speed.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="text-lg px-8 shadow-[0_0_20px_rgba(99,102,241,0.5)]" onClick={() => navigate('/dashboard')}>
              Start Learning <ArrowRight size={20} className="ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg">
              View Demo
            </Button>
          </div>
        </motion.div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2"
          >
            <Card className="h-64 p-8 bg-zinc-900/30 overflow-hidden relative group border-zinc-800 hover:border-indigo-500/50 transition-colors shadow-none">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all pointer-events-none" />
              <Brain className="w-12 h-12 text-indigo-400 mb-6" />
              <h3 className="text-2xl font-bold mb-2">Deep Knowledge Graph</h3>
              <p className="text-zinc-400 max-w-sm leading-relaxed">Every document you ingest builds a localized, semantic graph so the AI remembers context over time.</p>
            </Card>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
          >
            <Card className="h-64 p-8 bg-zinc-900/30 overflow-hidden border-zinc-800 hover:border-indigo-500/50 transition-colors group shadow-none">
              <Target className="w-12 h-12 text-indigo-400 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-2">Targeted Quizzes</h3>
              <p className="text-zinc-400 leading-relaxed">Auto-generated MCQs to test knowledge gaps.</p>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

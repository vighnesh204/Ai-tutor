import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CheckCircle2, ChevronRight, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const dummyQuestions = [
  {
    id: 1,
    topic: 'React Performance',
    question: 'Which hook should be used to memoize expensive calculations?',
    options: ['useMemo', 'useCallback', 'useEffect', 'useRef'],
    correct: 0,
  },
  {
    id: 2,
    topic: 'React Performance',
    question: 'How do you prevent a highly-nested child component from unecessary re-renders?',
    options: ['Context API', 'React.memo', 'useEffect array dependency', 'useState'],
    correct: 1,
  }
];

export function Quiz() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = dummyQuestions[currentIndex];
  // Calculate progress correctly (0 at start, to 100 after reaching the end)
  const progressPercent = ((currentIndex) / dummyQuestions.length) * 100;

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
    setIsAnswered(true);
    if (idx === currentQ.correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < dummyQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto py-24 flex flex-col items-center text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-8">
          <div className="w-24 h-24 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-indigo-500/20 shadow-inner">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-400">Quiz Complete!</h1>
          <p className="text-zinc-400 text-lg">You scored <span className="font-bold text-white text-xl mx-1">{score}</span> out of {dummyQuestions.length}</p>
        </motion.div>
        <div className="flex gap-4">
          <Button onClick={() => navigate('/dashboard')} variant="outline">Back to Dashboard</Button>
          <Button onClick={() => navigate('/chat')} variant="primary" className="shadow-[0_0_15px_rgba(99,102,241,0.4)]">Discuss Mistakes <ChevronRight size={16} className="ml-2"/></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto pt-8">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2 text-sm text-zinc-400 font-medium tracking-wide">
          <span>Question {currentIndex + 1} of {dummyQuestions.length}</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
          <motion.div 
            className="bg-indigo-500 h-full ease-out"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-8 border-zinc-800 bg-zinc-900/30">
            <Badge variant="primary" className="mb-6">{currentQ.topic}</Badge>
            <h2 className="text-2xl font-semibold mb-8 text-zinc-100 leading-snug">{currentQ.question}</h2>

            <div className="space-y-4">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const isCorrect = idx === currentQ.correct;
                const showStatus = isAnswered && (isSelected || isCorrect);
                
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    className={cn(
                      "w-full text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between group",
                      !isAnswered ? "border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 hover:border-zinc-700" : "",
                      isAnswered && isCorrect ? "border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.1)]" : "",
                      isAnswered && isSelected && !isCorrect ? "border-red-500/50 bg-red-500/10" : "",
                      isAnswered && !isSelected && !isCorrect ? "border-zinc-800 bg-zinc-900/10 opacity-40" : ""
                    )}
                  >
                    <span className={cn(
                      "font-medium text-[15px]",
                      isAnswered && isCorrect ? "text-emerald-400" : "",
                      isAnswered && isSelected && !isCorrect ? "text-red-400" : (!isAnswered ? "text-zinc-200" : "text-zinc-500")
                    )}>
                      {opt}
                    </span>
                    {showStatus && (
                      isCorrect 
                        ? <CheckCircle2 className="text-emerald-500" size={20} />
                        : <XCircle className="text-red-500" size={20} />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 flex justify-end border-t border-zinc-800/50 pt-6"
              >
                <Button onClick={handleNext} variant="primary" className="shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                  {currentIndex === dummyQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'} <ChevronRight size={16} className="ml-2" />
                </Button>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

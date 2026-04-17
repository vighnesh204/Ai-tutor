import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

export function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: 'Hello! I noticed you were studying System Design. Need me to explain microservice architectures vs monoliths?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMsg = { id: Date.now(), role: 'user', text: inputValue };
    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'ai', 
        text: "That's an excellent question! In microservices, data consistency is often managed using patterns like the Saga pattern or two-phase commits. Would you like a detailed breakdown of the Saga pattern?" 
      }]);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold flex items-center gap-2">
          <Bot className="text-indigo-400" size={24} />
          Your AI Tutor
        </h1>
        <div className="px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 flex items-center gap-2">
          <Sparkles size={14} className="text-indigo-400" /> Topic context active
        </div>
      </div>

      {/* Message Area */}
      <Card className="flex-1 flex flex-col overflow-hidden bg-zinc-900/30 p-0 border-zinc-800/80 mb-4 shadow-sm backdrop-blur-sm">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "shrink-0 w-8 h-8 rounded-full flex items-center justify-center border",
                  msg.role === 'user' ? "bg-zinc-800 border-zinc-700" : "bg-indigo-600 border-indigo-500"
                )}>
                  {msg.role === 'user' ? <User size={16} className="text-zinc-300" /> : <Bot size={16} className="text-white" />}
                </div>
                <div className={cn(
                  "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                  msg.role === 'user' 
                    ? "bg-zinc-800 text-zinc-100 rounded-tr-sm" 
                    : "bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-sm"
                )}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
             <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex gap-4 max-w-[85%] mr-auto"
              >
                <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center border border-indigo-500">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="px-4 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 rounded-tl-sm flex items-center gap-1.5 h-11">
                  <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                  <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.15 }} className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                  <motion.div animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.3 }} className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                </div>
             </motion.div>
          )}
        </div>
      </Card>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="relative mt-auto shrink-0">
        <Input 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask me anything..." 
          className="pr-12 h-14 bg-zinc-900 border-zinc-700 shadow-sm text-base focus:ring-1 focus:ring-indigo-500"
        />
        <Button 
          type="submit" 
          variant="ghost" 
          size="sm" 
          className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-indigo-400 bg-transparent hover:bg-zinc-800"
          disabled={!inputValue.trim() || isTyping}
        >
          <Send size={18} />
        </Button>
      </form>
    </div>
  );
}

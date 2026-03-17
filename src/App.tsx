/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, RotateCcw, Trophy, Brain, Lightbulb, ChevronDown } from 'lucide-react';

// Riddle Data
const RIDDLES = [
  { id: 1, question: "What has to be broken before you can use it?", answer: "An egg", difficulty: "Easy" },
  { id: 2, question: "I’m tall when I’m young, and I’m short when I’m old. What am I?", answer: "A candle", difficulty: "Easy" },
  { id: 3, question: "What month of the year has 28 days?", answer: "All of them", difficulty: "Easy" },
  { id: 4, question: "What is full of holes but still holds water?", answer: "A sponge", difficulty: "Easy" },
  { id: 5, question: "What question can you never answer yes to?", answer: "Are you asleep yet?", difficulty: "Easy" },
  { id: 6, question: "What is always in front of you but can’t be seen?", answer: "The future", difficulty: "Easy" },
  { id: 7, question: "There’s a one-story house in which everything is yellow. Yellow walls, yellow doors, yellow furniture. What color are the stairs?", answer: "There aren't any—it's a one-story house", difficulty: "Easy" },
  { id: 8, question: "What can you break, even if you never pick it up or touch it?", answer: "A promise", difficulty: "Medium" },
  { id: 9, question: "What goes up but never comes down?", answer: "Your age", difficulty: "Medium" },
  { id: 10, question: "A man who was outside in the rain without an umbrella or hat didn’t get a single hair on his head wet. Why?", answer: "He was bald", difficulty: "Medium" },
  { id: 11, question: "What gets wet while drying?", answer: "A towel", difficulty: "Medium" },
  { id: 12, question: "I have branches, but no fruit, trunk, or leaves. What am I?", answer: "A bank", difficulty: "Medium" },
  { id: 13, question: "The more of this there is, the less you see. What is it?", answer: "Darkness", difficulty: "Medium" },
  { id: 14, question: "What can’t talk but will reply when spoken to?", answer: "An echo", difficulty: "Medium" },
  { id: 15, question: "What has keys, but no locks; space, but no room; and you can enter, but never leave?", answer: "A keyboard", difficulty: "Hard" },
  { id: 16, question: "What has many teeth, but cannot bite?", answer: "A comb", difficulty: "Hard" },
  { id: 17, question: "What has many eyes, but cannot see?", answer: "A potato", difficulty: "Hard" },
  { id: 18, question: "What has one eye, but cannot see?", answer: "A needle", difficulty: "Hard" },
  { id: 19, question: "What has many needles, but cannot sew?", answer: "A pine tree", difficulty: "Hard" },
  { id: 20, question: "What has a head and a tail but no body?", answer: "A coin", difficulty: "Hard" },
  { id: 21, question: "What building has the most stories?", answer: "A library", difficulty: "Easy" },
  { id: 22, question: "What can travel around the world while staying in a corner?", answer: "A stamp", difficulty: "Medium" },
];

export default function App() {
  const [category, setCategory] = useState('All');
  const [currentRiddleIndex, setCurrentRiddleIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [shownIds, setShownIds] = useState<number[]>([]);

  const filteredRiddles = useMemo(() => {
    if (category === 'All') return RIDDLES;
    return RIDDLES.filter(r => r.difficulty === category);
  }, [category]);

  const currentRiddle = filteredRiddles[currentRiddleIndex] || filteredRiddles[0];

  const handleNext = () => {
    setShowAnswer(false);
    
    // Add current to shown
    const newShownIds = [...shownIds, currentRiddle.id];
    setShownIds(newShownIds);

    // Find remaining
    const remaining = filteredRiddles.filter(r => !newShownIds.includes(r.id));

    if (remaining.length === 0) {
      // Reset if all shown
      setShownIds([]);
      setCurrentRiddleIndex(Math.floor(Math.random() * filteredRiddles.length));
    } else {
      // Pick a random one from remaining
      const nextRiddle = remaining[Math.floor(Math.random() * remaining.length)];
      const nextIndex = filteredRiddles.findIndex(r => r.id === nextRiddle.id);
      setCurrentRiddleIndex(nextIndex);
    }
  };

  const handleReveal = () => {
    if (!showAnswer) {
      setScore(s => s + 1);
      setShowAnswer(true);
    }
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value);
    setCurrentRiddleIndex(0);
    setShowAnswer(false);
    setShownIds([]);
  };

  const handleReset = () => {
    setScore(0);
    setShownIds([]);
    setCurrentRiddleIndex(0);
    setShowAnswer(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans selection:bg-blue-100">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20 flex flex-col h-[750px] relative">
        {/* Status Bar Simulation */}
        <div className="h-6 bg-blue-600 flex justify-end items-center px-6 gap-2 opacity-90">
          <div className="w-3 h-3 rounded-full bg-white/40" />
          <div className="w-3 h-3 rounded-full bg-white/40" />
          <div className="w-3 h-3 rounded-full bg-white/40" />
        </div>

        {/* Header */}
        <header className="bg-blue-600 p-6 pt-4 text-white flex justify-between items-center shadow-md z-10">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Brain className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">RiddleQuest</h1>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
              <Trophy className="w-4 h-4 text-yellow-300" />
              <span className="font-mono font-bold text-sm tracking-tighter">{score}</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-60">Score</span>
          </div>
        </header>

        {/* Category Selector */}
        <div className="px-6 py-4 bg-white border-b border-slate-100 flex items-center justify-between">
          <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Difficulty
          </span>
          <div className="relative">
            <select 
              value={category}
              onChange={handleCategoryChange}
              className="appearance-none bg-slate-50 border border-slate-200 rounded-2xl px-5 py-2.5 pr-12 text-sm font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all cursor-pointer hover:bg-slate-100"
            >
              <option value="All">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-8 flex flex-col justify-center items-center text-center relative">
          {/* Background Decorative Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-50 rounded-full blur-3xl -z-10 opacity-50" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRiddle.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -10 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full flex flex-col items-center"
            >
              <div className="mb-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-sm border ${
                  currentRiddle.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                  currentRiddle.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                  'bg-rose-50 text-rose-600 border-rose-100'
                }`}>
                  {currentRiddle.difficulty}
                </span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-[1.3] mb-10 px-2 min-h-[120px] flex items-center justify-center">
                {currentRiddle.question}
              </h2>

              <div className="w-full min-h-[140px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {showAnswer ? (
                    <motion.div
                      key="answer"
                      initial={{ scale: 0.8, opacity: 0, rotateX: -90 }}
                      animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                      className="bg-blue-600 rounded-[2rem] p-8 w-full shadow-xl shadow-blue-200 relative overflow-hidden group"
                    >
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                      <p className="text-blue-200 text-[10px] font-black uppercase tracking-[0.3em] mb-2">The Answer is</p>
                      <p className="text-2xl md:text-3xl font-black text-white drop-shadow-sm">{currentRiddle.answer}</p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-4"
                    >
                      <div className="w-16 h-16 border-4 border-slate-100 border-t-blue-200 rounded-full animate-spin" />
                      <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">Thinking...</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer Actions */}
        <footer className="p-8 bg-white flex flex-col gap-4">
          <button
            onClick={handleReveal}
            disabled={showAnswer}
            className={`w-full py-5 rounded-[1.5rem] font-black text-lg shadow-xl transition-all active:scale-[0.97] flex items-center justify-center gap-3 relative overflow-hidden ${
              showAnswer 
                ? 'bg-slate-100 text-slate-300 cursor-not-allowed shadow-none' 
                : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-200'
            }`}
          >
            <Lightbulb className={`w-6 h-6 ${showAnswer ? 'opacity-20' : 'text-yellow-300'}`} />
            Reveal Answer
          </button>
          
          <button
            onClick={handleNext}
            className="w-full py-5 bg-white border-2 border-slate-100 text-slate-800 rounded-[1.5rem] font-black text-lg hover:bg-slate-50 hover:border-slate-200 transition-all active:scale-[0.97] flex items-center justify-center gap-3 shadow-sm"
          >
            Next Riddle
            <ChevronRight className="w-6 h-6 text-blue-600" />
          </button>

          <div className="mt-2 flex justify-center">
            <button 
              onClick={handleReset}
              className="text-slate-300 hover:text-slate-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-colors py-2"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Progress
            </button>
          </div>
        </footer>

        {/* Android Navigation Bar Simulation */}
        <div className="h-12 bg-slate-50 flex justify-center items-center gap-16 opacity-50">
          <div className="w-4 h-4 border-2 border-slate-400 rounded-sm rotate-45" />
          <div className="w-4 h-4 border-2 border-slate-400 rounded-full" />
          <div className="w-4 h-4 bg-slate-400 rounded-sm" />
        </div>
      </div>
    </div>
  );
}

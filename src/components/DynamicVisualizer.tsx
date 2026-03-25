import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, ChevronRight, ChevronLeft, Lightbulb } from 'lucide-react';
import { AnimationLogic, AnimationStep } from '../services/gemini';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DynamicVisualizerProps {
  title: string;
  logic: AnimationLogic;
}

const DynamicVisualizer: React.FC<DynamicVisualizerProps> = ({ title, logic }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setStepIndex(s => {
          if (s >= logic.steps.length - 1) {
            setIsPlaying(false);
            return s;
          }
          return s + 1;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, logic.steps.length]);

  const currentStep = logic.steps[stepIndex];

  const renderArray = (data: any[]) => (
    <div className="relative w-full h-64 flex items-end justify-center gap-2 border-b-2 border-slate-700/50 px-4 mb-10">
      {data.map((val, i) => {
        const isHighlighted = currentStep.highlightedIndices?.includes(i);
        const pointer = Object.entries(currentStep.pointers || {}).find(([_, idx]) => idx === i);
        
        return (
          <div key={i} className="flex-1 flex flex-col items-center h-full justify-end relative z-10">
            <motion.div 
              initial={false}
              animate={{ 
                height: typeof val === 'number' ? `${(val / Math.max(...data.filter(v => typeof v === 'number'), 1)) * 80}%` : '40px',
                backgroundColor: isHighlighted ? '#3B82F6' : '#1E293B',
                borderColor: isHighlighted ? '#60A5FA' : '#334155'
              }}
              className="w-full rounded-t-lg border-x border-t transition-colors flex items-center justify-center text-white font-bold text-xs"
            >
              {typeof val !== 'number' && val}
            </motion.div>
            <div className={cn(
              "mt-2 text-[10px] font-bold",
              isHighlighted ? "text-blue-400" : "text-slate-600"
            )}>
              {pointer ? pointer[0] : val}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderGrid = (grid: any[][]) => (
    <div className="grid gap-2 mb-10" style={{ gridTemplateColumns: `repeat(${grid[0]?.length || 1}, minmax(0, 1fr))` }}>
      {grid.map((row, r) => Array.isArray(row) ? row.map((val, c) => {
        const isHighlighted = currentStep.highlightedIndices?.includes(r * grid[0].length + c);
        return (
          <motion.div
            key={`${r}-${c}`}
            animate={{
              backgroundColor: isHighlighted ? '#3B82F6' : '#1E293B',
              scale: isHighlighted ? 1.1 : 1
            }}
            className="aspect-square rounded-lg border border-slate-700 flex items-center justify-center text-white font-bold text-sm"
          >
            {val}
          </motion.div>
        );
      }) : null)}
    </div>
  );

  const renderTree = (nodes: any[]) => (
    <div className="flex flex-wrap justify-center gap-8 mb-10">
      {nodes.map((node, i) => {
        const isHighlighted = currentStep.highlightedIndices?.includes(i);
        return (
          <motion.div
            key={i}
            animate={{
              backgroundColor: isHighlighted ? '#3B82F6' : '#1E293B',
              scale: isHighlighted ? 1.1 : 1
            }}
            className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center text-white font-bold text-sm relative"
          >
            {node.val || node}
            {node.label && <span className="absolute -top-6 text-[10px] text-slate-500">{node.label}</span>}
          </motion.div>
        );
      })}
    </div>
  );

  const renderContent = () => {
    const data = currentStep.state || logic.initialData;
    if (!data) {
      return <div className="text-slate-500 text-center py-10 font-mono text-sm italic">Waiting for state data...</div>;
    }
    
    // Ensure data is an array for array/grid/tree types
    const isDataArray = Array.isArray(data);
    
    switch (logic.visualType) {
      case 'array': 
        return renderArray(isDataArray ? data : []);
      case 'grid': 
        return renderGrid(isDataArray ? data : [[]]);
      case 'tree': 
        return renderTree(isDataArray ? data : []);
      default: 
        return <div className="text-white text-center py-10">Visualization type {logic.visualType} not supported yet.</div>;
    }
  };

  const formatValue = (val: any) => {
    if (val === null || val === undefined) return '-';
    if (typeof val === 'object') return JSON.stringify(val);
    return String(val);
  };

  return (
    <div className="w-full bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-10">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <div className="flex items-center gap-4">
          {currentStep.currentValue !== undefined && (
            <div className="text-right">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Current Value</div>
              <div className="text-2xl font-bold text-blue-400">{formatValue(currentStep.currentValue)}</div>
            </div>
          )}
          <div className="w-px h-8 bg-slate-800" />
          <div className="text-right">
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Step</div>
            <div className="text-2xl font-bold text-white">{stepIndex + 1} / {logic.steps.length}</div>
          </div>
        </div>
      </div>

      {renderContent()}

      <div className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shrink-0">
            <Lightbulb className="text-blue-400" size={20} />
          </div>
          <p className="text-slate-400 text-sm leading-relaxed italic">
            {currentStep.explanation}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => { setStepIndex(0); setIsPlaying(false); }}
          className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors text-slate-400"
          title="Reset"
        >
          <RotateCcw size={20} />
        </button>
        <button 
          onClick={() => setStepIndex(Math.max(0, stepIndex - 1))} 
          className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors text-slate-400"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-14 h-14 bg-blue-600 hover:bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-900/40 transition-all"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} fill="currentColor" />}
        </button>
        <button 
          onClick={() => setStepIndex(Math.min(logic.steps.length - 1, stepIndex + 1))} 
          className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors text-slate-400"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default DynamicVisualizer;

import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Loader2, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTIONS = [
  "Make the trip more relaxed",
  "Add more local food",
  "Add more nature activities",
  "Reduce the estimated cost",
  "Add a sunset viewpoint to Day 2"
];

interface RefinementBarProps {
  onRefine: (instruction: string) => void;
  isRefining: boolean;
  refineError: string | null;
  onClearError: () => void;
}

export const RefinementBar: React.FC<RefinementBarProps> = ({
  onRefine,
  isRefining,
  refineError,
  onClearError,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [instruction, setInstruction] = useState('');

  useEffect(() => {
    if (isRefining || refineError) {
      setIsExpanded(true);
    }
  }, [isRefining, refineError]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (instruction.trim() && !isRefining) {
      onRefine(instruction.trim());
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (!isRefining) {
      setInstruction(suggestion);
    }
  };

  const handleCancel = () => {
    if (!isRefining) {
      setIsExpanded(false);
      setInstruction('');
      onClearError();
    }
  };

  return (
    <div className="mb-6 sm:mb-8">
      <AnimatePresence initial={false} mode="wait">
        {!isExpanded ? (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="flex items-center justify-between"
          >
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-surface text-primary hover:border-accent/40 hover:text-accent text-xs sm:text-sm font-medium transition-all shadow-sm group"
            >
              <Sparkles className="w-4 h-4 text-accent group-hover:rotate-12 transition-transform" />
              <span>Refine with AI</span>
            </button>
          </motion.div>
        ) : (

          <motion.div
            key="expanded"
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="bg-surface border border-border rounded-2xl p-4 sm:p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-accent">
                  <Sparkles className="w-4 h-4 flex-shrink-0" />
                  <span>Refine your itinerary</span>
                </div>
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isRefining}
                  className="text-secondary hover:text-primary text-xs font-medium px-2 py-1 rounded-md hover:bg-border/30 transition-colors disabled:opacity-50 flex-shrink-0"
                >
                  Cancel
                </button>
              </div>

              <p className="text-xs text-secondary mb-3">
                What would you like to change?
              </p>

              <form onSubmit={handleSubmit} className="relative mb-3">
                <input
                  type="text"
                  value={instruction}
                  onChange={(e) => setInstruction(e.target.value)}
                  disabled={isRefining}
                  placeholder="e.g., Add a sunset viewpoint to Day 2..."
                  className="w-full bg-background border border-border rounded-xl px-3 sm:px-4 py-2.5 pr-22 sm:pr-28 text-xs sm:text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all disabled:opacity-60 min-w-0"
                  autoFocus
                />

                <button
                  type="submit"
                  disabled={!instruction.trim() || isRefining}
                  className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 bg-primary text-surface px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 sm:gap-1.5 flex-shrink-0"
                >
                  {isRefining ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span className="hidden sm:inline">Updating...</span>
                    </>
                  ) : (
                    <>
                      <span>Apply</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Suggestions */}
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 pt-1">
                <span className="text-xs text-secondary/80 mr-1">Try:</span>
                {SUGGESTIONS.map((suggestion, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={isRefining}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-[11px] sm:text-xs bg-background hover:bg-border/40 text-secondary hover:text-primary px-2.5 sm:px-3 py-1 rounded-full border border-border transition-colors disabled:opacity-50 break-words"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {refineError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3.5 pt-3 border-t border-border overflow-hidden"
                  >
                    <div className="flex items-start justify-between bg-red-50 text-red-700 text-xs p-2.5 sm:p-3 rounded-xl border border-red-100 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
                        <span className="break-words [overflow-wrap:anywhere]">{refineError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={onClearError}
                        className="text-red-500 hover:text-red-700 p-0.5 flex-shrink-0"
                        title="Dismiss"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

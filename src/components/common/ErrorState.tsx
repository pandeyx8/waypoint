import React from 'react';
import { AlertCircle, RotateCcw, Home } from 'lucide-react';
import { motion } from 'framer-motion';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  onStartOver: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry, onStartOver }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 text-center bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center max-w-md w-full bg-surface p-6 sm:p-8 rounded-2xl border border-border shadow-sm"
      >
        <div className="w-11 h-11 sm:w-12 sm:h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-5 sm:mb-6">
          <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        
        <h2 className="text-lg sm:text-xl font-semibold text-primary mb-2">Something went wrong</h2>
        
        <p className="text-xs sm:text-sm text-secondary mb-6 sm:mb-8 text-center break-words [overflow-wrap:anywhere] leading-relaxed">
          {message}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 w-full">
          <button
            type="button"
            onClick={onRetry}
            className="flex-1 bg-primary text-surface px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Try again</span>
          </button>
          <button
            type="button"
            onClick={onStartOver}
            className="flex-1 bg-surface text-primary border border-border px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium hover:bg-border/30 transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Start over</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

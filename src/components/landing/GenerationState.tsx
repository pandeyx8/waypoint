import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface GenerationStateProps {
  progressText: string;
}

export const GenerationState: React.FC<GenerationStateProps> = ({ progressText }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center max-w-sm"
      >
        <Loader2 className="w-10 h-10 text-accent animate-spin mb-8" />
        
        <h2 className="text-2xl font-medium text-primary mb-4">Planning your trip</h2>
        
        <div className="h-6 overflow-hidden relative w-full flex justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={progressText}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-secondary text-base absolute"
            >
              {progressText}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

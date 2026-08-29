import React, { useState } from 'react';
import { Plane, Compass, Sparkles, ArrowRight, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Itinerary } from '../../types';

const EXAMPLES = [
  "3 days in Jaipur for food and culture",
  "Weekend escape to Rishikesh",
  "5 days in Kerala with family",
  "4 days in Goa for beaches and cafes"
];

interface LandingProps {
  onGenerate: (prompt: string) => void;
  savedItinerary?: Itinerary | null;
  onContinueSaved?: () => void;
  guidanceMessage?: string | null;
  initialPrompt?: string;
}

export const Landing: React.FC<LandingProps> = ({
  onGenerate,
  savedItinerary,
  onContinueSaved,
  guidanceMessage,
  initialPrompt = ''
}) => {
  const [prompt, setPrompt] = useState(initialPrompt);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-12 relative overflow-hidden bg-background">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-border/30 to-transparent pointer-events-none" />

      <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center z-10 relative">
        {/* Top Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mb-4 sm:mb-6 text-accent font-medium tracking-wide text-xs sm:text-sm uppercase"
        >
          <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Waypoint</span>
        </motion.div>

        {savedItinerary && onContinueSaved && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 sm:mb-8 max-w-full"
          >
            <button
              type="button"
              onClick={onContinueSaved}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 bg-surface border border-accent/30 rounded-full text-xs font-medium text-primary hover:border-accent hover:shadow-sm transition-all group max-w-full text-left"
            >
              <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0" />
              <span className="break-words [overflow-wrap:anywhere] min-w-0">
                Resume planning: <strong className="font-semibold">{savedItinerary.trip.destination}</strong> ({savedItinerary.trip.durationDays}d)
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-secondary group-hover:text-primary transition-transform group-hover:translate-x-0.5 flex-shrink-0" />
            </button>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-primary mb-3 sm:mb-4 break-words [overflow-wrap:anywhere] leading-tight"
        >
          Where do you want to go?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-secondary text-sm sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-lg leading-relaxed"
        >
          Describe your ideal trip naturally, and we'll transform it into a structured, interactive itinerary.
        </motion.p>

        <AnimatePresence>
          {guidanceMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full mb-5 text-left bg-surface border border-accent/30 rounded-2xl p-4 sm:p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-accent font-medium text-xs sm:text-sm mb-1.5">
                <Sparkles className="w-4 h-4 flex-shrink-0" />
                <span>Let's plan your trip</span>
              </div>
              <p className="text-primary text-xs sm:text-sm leading-relaxed mb-2.5 break-words [overflow-wrap:anywhere]">
                {guidanceMessage}
              </p>
              <div className="text-[11px] sm:text-xs text-secondary">
                Tip: Include a <strong>destination</strong>, <strong>number of days</strong>, and what you'd like to experience.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSubmit}
          className="w-full mb-6 sm:mb-8 relative"
        >
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Tell us about your trip... e.g., 4 days in Manali with friends, nature, cafés, easy hikes..."
            className="w-full bg-surface border border-border rounded-2xl p-4 sm:p-6 pb-16 sm:pb-16 text-primary placeholder:text-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none min-h-[130px] sm:min-h-[140px] shadow-sm text-sm sm:text-lg"
          />
          <button
            type="submit"
            disabled={!prompt.trim()}
            className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 bg-primary text-surface px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm shadow-sm"
          >
            <span>Build my itinerary</span>
            <Plane className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row items-center gap-2.5 sm:gap-3 w-full justify-center text-xs sm:text-sm"
        >
          <span className="text-secondary text-xs sm:text-sm">Or try an example:</span>
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {EXAMPLES.map((example, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPrompt(example)}
                className="bg-surface border border-border px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs text-secondary hover:text-primary hover:border-primary/30 transition-colors break-words"
              >
                {example}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

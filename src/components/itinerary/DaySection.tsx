import React, { useState } from 'react';
import type { Day, Stop } from '../../types';
import { StopItem } from './StopItem';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { ChevronDown, ChevronUp, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DaySectionProps {
  day: Day;
  dayIndex: number;
  isFirstDay: boolean;
  onToggleComplete: (stopId: string) => void;
  onRemove: (stopId: string) => void;
  onEdit: (stop: Stop) => void;
  onAdd: () => void;
}

export const DaySection: React.FC<DaySectionProps> = ({
  day,
  isFirstDay,
  onToggleComplete,
  onRemove,
  onEdit,
  onAdd,
}) => {
  const [expanded, setExpanded] = useState(isFirstDay);

  return (
    <div className="mb-6 sm:mb-8">
      <div
        className="flex items-center justify-between py-3 sm:py-4 cursor-pointer border-b border-border mb-4 sm:mb-6 group gap-3"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-secondary uppercase">
              Day {day.day < 10 ? `0${day.day}` : day.day}
            </span>
            <span className="text-xs text-secondary px-2 py-0.5 bg-border/40 rounded-full flex-shrink-0">
              {day.stops.length} stops
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-medium text-primary group-hover:text-accent transition-colors break-words [overflow-wrap:anywhere] leading-snug">
            {day.title}
          </h3>
        </div>

        <button
          type="button"
          className="text-secondary hover:text-primary transition-colors p-1.5 flex-shrink-0"
          aria-label={expanded ? "Collapse day" : "Expand day"}
        >
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="relative pl-0 sm:pl-1 md:pl-2">

              <div className="absolute left-[20px] sm:left-[24px] top-6 bottom-10 w-[2px] bg-border/80 -z-10" />

              <SortableContext
                items={day.stops.map(s => s.id)}
                strategy={verticalListSortingStrategy}
              >
                {day.stops.length > 0 ? (
                  day.stops.map(stop => (
                    <StopItem
                      key={stop.id}
                      stop={stop}
                      onToggleComplete={() => onToggleComplete(stop.id)}
                      onRemove={() => onRemove(stop.id)}
                      onEdit={() => onEdit(stop)}
                    />
                  ))
                ) : (
                  <div className="py-6 text-center border-2 border-dashed border-border rounded-xl mb-4 text-xs sm:text-sm text-secondary">
                    No stops planned yet.
                  </div>
                )}
              </SortableContext>

              <button
                type="button"
                onClick={onAdd}
                className="w-full py-3 mt-1.5 border-2 border-dashed border-border rounded-xl text-secondary hover:text-primary hover:border-primary/30 transition-colors flex items-center justify-center gap-2 text-xs sm:text-sm font-medium bg-surface/50"
              >
                <Plus className="w-4 h-4" />
                <span>Add stop</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Stop } from '../../types';
import { MapPin, Clock, GripVertical, CheckCircle2, Circle, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface StopItemProps {
  stop: Stop;
  onToggleComplete: () => void;
  onRemove: () => void;
  onEdit: () => void;
}

export const StopItem: React.FC<StopItemProps> = ({ stop, onToggleComplete, onRemove, onEdit }) => {
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stop.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative flex items-start gap-2.5 sm:gap-3.5 p-3 sm:p-4 mb-3 bg-surface rounded-xl border ${isDragging ? 'border-accent shadow-lg z-50 opacity-90' : 'border-border shadow-sm'
        } ${stop.completed ? 'opacity-60' : 'opacity-100'} transition-opacity group`}
    >

      <div
        {...attributes}
        {...listeners}
        className="mt-1 cursor-grab text-border hover:text-secondary active:cursor-grabbing flex-shrink-0 touch-none"
        title="Drag to reorder"
      >
        <GripVertical className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>

      {/* Main Content Area - allowed to shrink and wrap */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          {/* Clickable toggle + title & time */}
          <div
            className="flex-1 min-w-0 cursor-pointer"
            onClick={() => setExpanded(!expanded)}
          >
            {/* Top row Checkbox + Title (natural wrap) */}
            <div className="flex items-start gap-2 sm:gap-2.5 mb-1 min-w-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleComplete();
                }}
                className={`flex-shrink-0 mt-0.5 transition-colors ${stop.completed ? 'text-accent' : 'text-border hover:text-secondary'}`}
                aria-label={stop.completed ? "Mark incomplete" : "Mark completed"}
              >
                {stop.completed ? (
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Circle className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>

              <h3 className={`font-medium text-sm sm:text-base leading-snug break-words [overflow-wrap:anywhere] min-w-0 flex-1 ${stop.completed ? 'line-through text-secondary' : 'text-primary'
                }`}>
                {stop.title}
              </h3>
            </div>

            {/* Sub-row Time & metadata (wraps naturally on small screens) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-secondary pl-6 sm:pl-7.5">
              <span className="font-medium text-primary/80">{stop.time}</span>
              <span>•</span>
              <span className="capitalize">{stop.type}</span>
              {stop.durationMinutes > 0 && (
                <>
                  <span>•</span>
                  <span>{stop.durationMinutes}m</span>
                </>
              )}
            </div>
          </div>

          {/* 3-Dot Contextual Menu  Fixed size, NEVER shrink or push out */}
          <div className="relative flex-shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen(!menuOpen);
              }}
              className="p-1.5 text-secondary hover:text-primary rounded-lg hover:bg-border/40 transition-colors"
              aria-label="Stop options"
            >
              <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setMenuOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.1 }}
                    className="absolute right-0 top-9 w-32 bg-surface border border-border rounded-xl shadow-lg z-40 py-1 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => { setMenuOpen(false); onEdit(); }}
                      className="w-full text-left px-3.5 py-2 text-xs sm:text-sm text-primary hover:bg-border/30 flex items-center gap-2"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => { setMenuOpen(false); onRemove(); }}
                      className="w-full text-left px-3.5 py-2 text-xs sm:text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Expanded Details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden pl-6 sm:pl-7.5"
            >
              <div className="pt-3 mt-2 border-t border-border/50 text-xs sm:text-sm text-secondary space-y-2.5">
                <p className="leading-relaxed break-words [overflow-wrap:anywhere]">
                  {stop.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <div className="flex items-center gap-1 text-secondary/80">
                    <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{stop.durationMinutes} min</span>
                  </div>

                  {stop.location && (
                    <div className="flex items-center gap-1 text-secondary/80 break-words [overflow-wrap:anywhere] min-w-0">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="break-words">{stop.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

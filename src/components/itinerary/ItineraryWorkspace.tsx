import React, { useState } from 'react';
import { TripHeader } from './TripHeader';
import { DaySection } from './DaySection';
import { RefinementBar } from './RefinementBar';
import type { Itinerary, Stop } from '../../types';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { StopFormDialog } from './StopFormDialog';
import { AnimatePresence } from 'framer-motion';

interface ItineraryWorkspaceProps {
  itinerary: Itinerary;
  onNewTrip: () => void;
  onRegenerate: () => void;
  isRegenerating: boolean;
  onRefine: (instruction: string) => void;
  isRefining: boolean;
  refineError: string | null;
  onClearRefineError: () => void;
  onToggleComplete: (dayIndex: number, stopId: string) => void;
  onRemoveStop: (dayIndex: number, stopId: string) => void;
  onReorderStops: (dayIndex: number, oldIndex: number, newIndex: number) => void;
  onAddStop: (dayIndex: number, stop: Stop) => void;
  onUpdateStop: (dayIndex: number, stopId: string, updates: Partial<Stop>) => void;
}

export const ItineraryWorkspace: React.FC<ItineraryWorkspaceProps> = ({
  itinerary,
  onNewTrip,
  onRegenerate,
  isRegenerating,
  onRefine,
  isRefining,
  refineError,
  onClearRefineError,
  onToggleComplete,
  onRemoveStop,
  onReorderStops,
  onAddStop,
  onUpdateStop
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editingStop, setEditingStop] = useState<{ dayIndex: number, stop?: Stop } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent, dayIndex: number) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const day = itinerary.days[dayIndex];
      const oldIndex = day.stops.findIndex(s => s.id === active.id);
      const newIndex = day.stops.findIndex(s => s.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        onReorderStops(dayIndex, oldIndex, newIndex);
      }
    }
  };

  const openAddForm = (dayIndex: number) => {
    setEditingStop({ dayIndex });
    setFormOpen(true);
  };

  const openEditForm = (dayIndex: number, stop: Stop) => {
    setEditingStop({ dayIndex, stop });
    setFormOpen(true);
  };

  const handleFormSubmit = (stop: Stop) => {
    if (editingStop) {
      if (editingStop.stop) {
        onUpdateStop(editingStop.dayIndex, editingStop.stop.id, stop);
      } else {
        onAddStop(editingStop.dayIndex, { ...stop, id: `stop-${Date.now()}` });
      }
    }
    setFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <TripHeader
        trip={itinerary.trip}
        onNewTrip={onNewTrip}
        onRegenerate={onRegenerate}
        isRegenerating={isRegenerating}
      />

      <main className="max-w-3xl mx-auto px-3 sm:px-4 py-5 sm:py-8 md:px-6 relative">
        {/* Loading overlay during regeneration */}
        <AnimatePresence>
          {isRegenerating && (
            <div className="absolute inset-0 z-10 bg-background/50 backdrop-blur-[2px] flex justify-center pt-16 sm:pt-20 rounded-xl">
              <div className="bg-surface px-5 py-2.5 sm:px-6 sm:py-3 rounded-full shadow-lg border border-border flex items-center gap-2.5 sm:gap-3 h-fit">
                <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                <span className="text-xs sm:text-sm font-medium">Re-planning trip...</span>
              </div>
            </div>
          )}
        </AnimatePresence>

        <RefinementBar
          onRefine={onRefine}
          isRefining={isRefining}
          refineError={refineError}
          onClearError={onClearRefineError}
        />

        {itinerary.days.map((day, dayIndex) => (
          <DndContext
            key={day.day}
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={(e) => handleDragEnd(e, dayIndex)}
          >
            <DaySection
              day={day}
              dayIndex={dayIndex}
              isFirstDay={dayIndex === 0}
              onToggleComplete={(stopId) => onToggleComplete(dayIndex, stopId)}
              onRemove={(stopId) => onRemoveStop(dayIndex, stopId)}
              onEdit={(stop) => openEditForm(dayIndex, stop)}
              onAdd={() => openAddForm(dayIndex)}
            />
          </DndContext>
        ))}
      </main>

      <AnimatePresence>
        {formOpen && editingStop && (
          <StopFormDialog
            initialData={editingStop.stop}
            onClose={() => setFormOpen(false)}
            onSubmit={handleFormSubmit}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

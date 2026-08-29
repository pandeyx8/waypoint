import { useState, useCallback, useEffect, useRef } from 'react';
import type { Itinerary, Stop } from '../types';
import { arrayMove } from '@dnd-kit/sortable';
import { saveItinerary, loadItinerary } from '../lib/storage/itineraryStorage';

export const useItinerary = () => {
  const [itinerary, setItineraryState] = useState<Itinerary | null>(null);
  const [originalPrompt, setOriginalPrompt] = useState<string>('');
  const isInitialMount = useRef(true);

  // Initialize from localStorage on application startup
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      const saved = loadItinerary();
      if (saved && saved.itinerary) {
        setItineraryState(saved.itinerary);
        setOriginalPrompt(saved.originalPrompt || '');
      }
    }
  }, []);

  // Helper to update both state and localStorage
  const updateAndPersist = useCallback((
    updater: (prev: Itinerary | null) => Itinerary | null,
    promptToSave?: string
  ) => {
    setItineraryState((prev) => {
      const updated = updater(prev);
      if (updated) {
        const prompt = promptToSave !== undefined ? promptToSave : originalPrompt;
        saveItinerary(updated, prompt);
      }
      return updated;
    });
  }, [originalPrompt]);

  const setItinerary = useCallback((newItinerary: Itinerary | null, prompt?: string) => {
    if (prompt !== undefined) {
      setOriginalPrompt(prompt);
    }
    setItineraryState(newItinerary);
    if (newItinerary) {
      saveItinerary(newItinerary, prompt !== undefined ? prompt : originalPrompt);
    }
  }, [originalPrompt]);

  const updateStop = useCallback((dayIndex: number, stopId: string, updates: Partial<Stop>) => {
    updateAndPersist((prev) => {
      if (!prev) return prev;
      const newDays = [...prev.days];
      newDays[dayIndex] = {
        ...newDays[dayIndex],
        stops: newDays[dayIndex].stops.map((stop: Stop) => 
          stop.id === stopId ? { ...stop, ...updates } : stop
        )
      };
      return { ...prev, days: newDays };
    });
  }, [updateAndPersist]);

  const toggleStopCompletion = useCallback((dayIndex: number, stopId: string) => {
    updateAndPersist((prev) => {
      if (!prev) return prev;
      const newDays = [...prev.days];
      newDays[dayIndex] = {
        ...newDays[dayIndex],
        stops: newDays[dayIndex].stops.map((stop: Stop) => 
          stop.id === stopId ? { ...stop, completed: !stop.completed } : stop
        )
      };
      return { ...prev, days: newDays };
    });
  }, [updateAndPersist]);

  const removeStop = useCallback((dayIndex: number, stopId: string) => {
    updateAndPersist((prev) => {
      if (!prev) return prev;
      const newDays = [...prev.days];
      newDays[dayIndex] = {
        ...newDays[dayIndex],
        stops: newDays[dayIndex].stops.filter((stop: Stop) => stop.id !== stopId)
      };
      return { ...prev, days: newDays };
    });
  }, [updateAndPersist]);

  const addStop = useCallback((dayIndex: number, newStop: Stop) => {
    updateAndPersist((prev) => {
      if (!prev) return prev;
      const newDays = [...prev.days];
      newDays[dayIndex] = {
        ...newDays[dayIndex],
        stops: [...newDays[dayIndex].stops, newStop]
      };
      return { ...prev, days: newDays };
    });
  }, [updateAndPersist]);

  const reorderStops = useCallback((dayIndex: number, oldIndex: number, newIndex: number) => {
    updateAndPersist((prev) => {
      if (!prev) return prev;
      const newDays = [...prev.days];
      newDays[dayIndex] = {
        ...newDays[dayIndex],
        stops: arrayMove(newDays[dayIndex].stops, oldIndex, newIndex)
      };
      return { ...prev, days: newDays };
    });
  }, [updateAndPersist]);

  return {
    itinerary,
    originalPrompt,
    setItinerary,
    updateStop,
    toggleStopCompletion,
    removeStop,
    addStop,
    reorderStops
  };
};

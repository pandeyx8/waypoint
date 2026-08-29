import { useState, useRef, useCallback } from 'react';
import { refineItinerary } from '../ai/api';
import type { Itinerary } from '../types';

export const useRefinement = (
  onSuccess: (updatedItinerary: Itinerary) => void
) => {
  const [isRefining, setIsRefining] = useState(false);
  const [refineError, setRefineError] = useState<string | null>(null);

  const requestCounter = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const refine = useCallback(async (currentItinerary: Itinerary, instruction: string) => {
    if (!instruction.trim()) return;

    requestCounter.current += 1;
    const currentRequestId = requestCounter.current;

    // Abort previous in-flight refinement request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setIsRefining(true);
    setRefineError(null);

    try {
      const updatedItinerary = await refineItinerary(
        currentItinerary,
        instruction,
        abortControllerRef.current.signal
      );

      // Stale response guard
      if (currentRequestId === requestCounter.current) {
        setIsRefining(false);
        onSuccess(updatedItinerary);
      }
    } catch (err: any) {
      if (err.name === 'AbortError') {
        return;
      }

      if (currentRequestId === requestCounter.current) {
        console.error('Refinement failed:', err);
        setIsRefining(false);
        setRefineError(err.message || "We couldn't apply that change. Your current itinerary is still safe.");
      }
    }
  }, [onSuccess]);

  const clearRefineError = useCallback(() => {
    setRefineError(null);
  }, []);

  return {
    isRefining,
    refineError,
    refine,
    clearRefineError,
  };
};

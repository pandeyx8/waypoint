import { useState, useRef, useCallback } from 'react';
import { generateItinerary } from '../ai/api';
import type { Itinerary, GenerationState } from '../types';

const LOADING_STAGES = [
  'Understanding your preferences...',
  'Finding a sensible route...',
  'Organizing your days...',
  'Adding places worth visiting...',
  'Finalizing your itinerary...'
];

export const useGeneration = (onSuccess: (data: Itinerary, prompt: string) => void) => {
  const [state, setState] = useState<GenerationState>('idle');
  const [progressText, setProgressText] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [guidanceMessage, setGuidanceMessage] = useState<string | null>(null);

  const requestCounter = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const stageIntervalRef = useRef<number | null>(null);

  const startLoadingStages = () => {
    let stageIndex = 0;
    setProgressText(LOADING_STAGES[0]);
    
    stageIntervalRef.current = window.setInterval(() => {
      stageIndex = (stageIndex + 1) % LOADING_STAGES.length;
      if (stageIndex < LOADING_STAGES.length) {
        setProgressText(LOADING_STAGES[stageIndex]);
      }
    }, 2500);
  };

  const stopLoadingStages = () => {
    if (stageIntervalRef.current !== null) {
      clearInterval(stageIntervalRef.current);
      stageIntervalRef.current = null;
    }
  };

  const generate = useCallback(async (prompt: string) => {
    requestCounter.current += 1;
    const currentRequestId = requestCounter.current;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setState('loading');
    setError(null);
    setGuidanceMessage(null);
    startLoadingStages();

    try {
      const result = await generateItinerary(prompt, abortControllerRef.current.signal);
      
      if (currentRequestId === requestCounter.current) {
        if (result.isTripRequest && result.trip && result.days) {
          setState('success');
          onSuccess({ trip: result.trip, days: result.days }, prompt);
        } else {
          // Input was not a valid trip request or needs more info
          setState('guidance');
          setGuidanceMessage(
            result.message || "Tell me where you'd like to go and what kind of trip you're planning."
          );
        }
      }
    } catch (err: any) {
      if (err.name === 'AbortError') {
        return;
      }
      
      if (currentRequestId === requestCounter.current) {
        console.error('Generation failed:', err);
        setState('error');
        setError(err.message || "We couldn't build your itinerary this time.");
      }
    } finally {
      if (currentRequestId === requestCounter.current) {
        stopLoadingStages();
      }
    }
  }, [onSuccess]);

  const reset = useCallback(() => {
    setState('idle');
    setProgressText('');
    setError(null);
    setGuidanceMessage(null);
  }, []);

  return {
    state,
    progressText,
    error,
    guidanceMessage,
    generate,
    reset
  };
};

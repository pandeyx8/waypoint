import type { Itinerary } from '../../types';
import { itinerarySchema } from '../../validation/schema';

const STORAGE_KEY = 'waypoint_saved_itinerary';

export interface SavedItineraryData {
  itinerary: Itinerary;
  originalPrompt: string;
  lastUpdated: string;
}

/**
 * Saves the current validated itinerary and prompt to localStorage.
 */
export const saveItinerary = (itinerary: Itinerary, originalPrompt: string): void => {
  try {
    const payload: SavedItineraryData = {
      itinerary,
      originalPrompt,
      lastUpdated: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn('Failed to save itinerary to localStorage:', error);
  }
};

/**
 * Loads the saved itinerary from localStorage, validating its shape with Zod.
 * Returns null if no data exists or if the stored data is malformed.
 */
export const loadItinerary = (): SavedItineraryData | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      clearItinerary();
      return null;
    }

    // Validate the itinerary structure
    const validation = itinerarySchema.safeParse(parsed.itinerary);
    if (!validation.success) {
      console.warn('Corrupted itinerary in localStorage, resetting storage:', validation.error);
      clearItinerary();
      return null;
    }

    return {
      itinerary: validation.data,
      originalPrompt: typeof parsed.originalPrompt === 'string' ? parsed.originalPrompt : '',
      lastUpdated: typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : new Date().toISOString(),
    };
  } catch (error) {
    console.warn('Error reading from localStorage, resetting storage:', error);
    clearItinerary();
    return null;
  }
};

/**
 * Clears the saved itinerary from localStorage.
 */
export const clearItinerary = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('Failed to clear itinerary from localStorage:', error);
  }
};

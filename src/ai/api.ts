import type { AIGenerationResponse, Itinerary } from '../types';
import { aiGenerationResponseSchema, validTripResponseSchema } from '../validation/schema';

export const generateItinerary = async (
  prompt: string, 
  signal: AbortSignal
): Promise<AIGenerationResponse> => {
  const response = await fetch('/api/generate-itinerary', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to reach travel planning service. Please check your connection and try again.');
  }

  const rawData = await response.json();
  
  if (rawData.error) {
    throw new Error(rawData.error);
  }
  
  // Validate using Zod discriminated union
  const result = aiGenerationResponseSchema.safeParse(rawData);
  if (!result.success) {
    console.error('Validation error for AI response:', result.error);
    throw new Error('Received an itinerary in an unexpected format. Try generating it again.');
  }

  return result.data;
};

export const refineItinerary = async (
  itinerary: Itinerary,
  instruction: string,
  signal: AbortSignal
): Promise<Itinerary> => {
  const response = await fetch('/api/refine-itinerary', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ itinerary, instruction }),
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to reach refinement service. Your current itinerary remains safe.');
  }

  const rawData = await response.json();
  
  if (rawData.error) {
    throw new Error(rawData.error);
  }
  
  // Validate the response
  const result = validTripResponseSchema.safeParse(rawData);
  if (!result.success) {
    console.error('Validation error on refinement response:', result.error);
    throw new Error('Unable to apply changes due to an unexpected format. Your current itinerary remains safe.');
  }

  return {
    trip: result.data.trip,
    days: result.data.days,
  };
};

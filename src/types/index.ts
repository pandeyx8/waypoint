import { z } from 'zod';
import { 
  stopSchema, 
  daySchema, 
  tripSchema, 
  itinerarySchema,
  validTripResponseSchema,
  invalidTripResponseSchema,
  aiGenerationResponseSchema
} from '../validation/schema';

export type Stop = z.infer<typeof stopSchema>;
export type Day = z.infer<typeof daySchema>;
export type Trip = z.infer<typeof tripSchema>;
export type Itinerary = z.infer<typeof itinerarySchema>;

export type ValidTripResponse = z.infer<typeof validTripResponseSchema>;
export type InvalidTripResponse = z.infer<typeof invalidTripResponseSchema>;
export type AIGenerationResponse = z.infer<typeof aiGenerationResponseSchema>;

export type GenerationState = 'idle' | 'loading' | 'success' | 'error' | 'guidance';

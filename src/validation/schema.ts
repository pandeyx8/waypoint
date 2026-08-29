import { z } from 'zod';

export const stopSchema = z.object({
  id: z.string(),
  time: z.string(),
  title: z.string(),
  type: z.enum(['activity', 'transport', 'dining', 'accommodation']),
  durationMinutes: z.number(),
  description: z.string(),
  estimatedCost: z.number().optional(),
  currency: z.string().optional(),
  location: z.string().optional(),
  travelTimeFromPreviousMinutes: z.number().optional(),
  completed: z.boolean().optional().default(false),
});

export const daySchema = z.object({
  day: z.number(),
  title: z.string(),
  summary: z.string(),
  stops: z.array(stopSchema),
});

export const tripSchema = z.object({
  destination: z.string(),
  durationDays: z.number(),
  summary: z.string(),
  estimatedBudget: z.object({
    amount: z.number(),
    currency: z.string(),
  }).optional(),
  travelStyle: z.array(z.string()).optional(),
});

export const itinerarySchema = z.object({
  trip: tripSchema,
  days: z.array(daySchema),
});

// Discriminated union for AI response contract
export const validTripResponseSchema = z.object({
  isTripRequest: z.literal(true),
  status: z.literal('ready'),
  message: z.string().nullable().optional(),
  trip: tripSchema,
  days: z.array(daySchema),
});

export const invalidTripResponseSchema = z.object({
  isTripRequest: z.literal(false),
  status: z.literal('needs_input'),
  message: z.string(),
  trip: z.null().optional(),
  days: z.null().optional(),
});

export const aiGenerationResponseSchema = z.discriminatedUnion('isTripRequest', [
  validTripResponseSchema,
  invalidTripResponseSchema,
]);

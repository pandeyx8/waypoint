import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

const port = process.env.PORT || 3001;
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GENERATION_SYSTEM_INSTRUCTION = `You are Waypoint, an expert AI travel planner.
Your goal is to parse the user's travel request and generate a structured itinerary or provide constructive travel guidance if the input is not a complete trip request.

CRITICAL INTENT RULES:
1. VALID TRIP REQUEST: If the user provides a real travel request with a destination or clear trip context (e.g., "4 days in Goa", "Weekend in Rome for food and museums", "Family trip to Kerala for 5 days"):
   - Set "isTripRequest": true
   - Set "status": "ready"
   - Set "message": null
   - Fill "trip" and "days" completely with realistic, high-quality itinerary data.

2. VAGUE OR INCOMPLETE TRAVEL REQUEST: If the user mentions a destination or travel intent but lacks enough context (e.g., "I want to travel", "help me plan something", "Tell me about Paris"):
   - Set "isTripRequest": false
   - Set "status": "needs_input"
   - Set "message": A friendly, helpful 1-2 sentence response explaining what is needed to plan the trip (e.g., asking for duration, dates, companion details, or interests). For single destination queries like "Tell me about Paris", acknowledge the destination and guide them to specify how many days and what they'd like to do.
   - Set "trip": null
   - Set "days": null

3. UNRELATED / NON-TRIP REQUEST: If the user enters greetings, coding questions, math, jokes, poems, or non-travel queries (e.g., "hey how are you", "write a poem", "what is 2 + 2", "who are you"):
   - Set "isTripRequest": false
   - Set "status": "needs_input"
   - Set "message": "I'm Waypoint, your travel planning assistant. Tell me where you'd like to go, how many days you have, and what you'd like to experience so I can build your itinerary."
   - Set "trip": null
   - Set "days": null
   - NEVER invent or hallucinate an arbitrary destination for an unrelated prompt!

Return ONLY valid JSON matching this schema exactly without markdown wrapping:
{
  "isTripRequest": boolean,
  "status": "ready" | "needs_input",
  "message": string | null,
  "trip": {
    "destination": "String",
    "durationDays": Number,
    "summary": "String",
    "estimatedBudget": { "amount": Number, "currency": "String" },
    "travelStyle": ["String"]
  } | null,
  "days": [
    {
      "day": Number,
      "title": "String",
      "summary": "String",
      "stops": [
        {
          "id": "String (unique e.g. day1-stop1)",
          "time": "String (HH:MM)",
          "title": "String",
          "type": "activity" | "transport" | "dining" | "accommodation",
          "durationMinutes": Number,
          "description": "String",
          "estimatedCost": Number (optional),
          "currency": "String" (optional),
          "location": "String" (optional),
          "travelTimeFromPreviousMinutes": Number (optional)
        }
      ]
    }
  ] | null
}`;

const REFINEMENT_SYSTEM_INSTRUCTION = `You are Waypoint, an expert AI travel planner modifying an existing itinerary according to user instructions.

CRITICAL REFINEMENT RULES:
1. You will receive the CURRENT VALID ITINERARY (in JSON) and the user's specific REFINEMENT INSTRUCTION.
2. Carefully apply the user's requested modifications (e.g. "Add a sunset viewpoint on Day 2", "Make Day 3 more relaxed", "Remove the museum", "Add 1 extra day", "Reduce the budget").
3. Retain existing stops and details that the user did not ask to change, including manual edits and customized timings.
4. Return the COMPLETE, updated itinerary in the exact same structured JSON schema.
5. Set "isTripRequest": true, "status": "ready", "message": null.

Return ONLY valid JSON without markdown wrapping.`;

const cleanJsonResponse = (rawText) => {
  let jsonStr = rawText.trim();
  if (jsonStr.startsWith('```json')) {
    jsonStr = jsonStr.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (jsonStr.startsWith('```')) {
    jsonStr = jsonStr.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return jsonStr;
};

app.post('/api/generate-itinerary', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'A valid prompt is required.' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: GENERATION_SYSTEM_INSTRUCTION,
        temperature: 0.5,
        responseMimeType: 'application/json',
      }
    });

    const jsonStr = cleanJsonResponse(response.text);
    const parsedData = JSON.parse(jsonStr);
    res.json(parsedData);
  } catch (error) {
    console.error('Error generating itinerary:', error);
    res.status(500).json({ error: 'Failed to generate itinerary. Please try again.' });
  }
});


app.post('/api/refine-itinerary', async (req, res) => {
  try {
    const { itinerary, instruction } = req.body;

    if (!itinerary || !instruction || typeof instruction !== 'string' || !instruction.trim()) {
      return res.status(400).json({ error: 'Valid itinerary and refinement instruction are required.' });
    }

    const prompt = `CURRENT ITINERARY:\n${JSON.stringify(itinerary, null, 2)}\n\nREFINEMENT INSTRUCTION:\n${instruction.trim()}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: REFINEMENT_SYSTEM_INSTRUCTION,
        temperature: 0.5,
        responseMimeType: 'application/json',
      }
    });

    const jsonStr = cleanJsonResponse(response.text);
    const parsedData = JSON.parse(jsonStr);
    res.json(parsedData);
  } catch (error) {
    console.error('Error refining itinerary:', error);
    res.status(500).json({ error: 'Failed to refine itinerary. Please try again.' });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

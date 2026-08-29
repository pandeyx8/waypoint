import type { Itinerary } from '../types';

export const mockItinerary: Itinerary = {
  trip: {
    destination: 'Manali, Himachal Pradesh',
    durationDays: 4,
    summary: 'A relaxed nature-focused trip for three friends, exploring cafes, easy hikes, and local culture.',
    estimatedBudget: {
      amount: 20000,
      currency: 'INR',
    },
    travelStyle: ['nature', 'cafes', 'hiking'],
  },
  days: [
    {
      day: 1,
      title: 'Arrival & Old Manali',
      summary: 'Settle in, explore the charm of Old Manali, and relax by the riverside.',
      stops: [
        {
          id: 'd1-s1',
          time: '09:30',
          title: 'Arrive in Manali',
          type: 'transport',
          durationMinutes: 30,
          description: 'Arrive at the Manali bus stand and take a taxi to your hotel in Old Manali.',
          estimatedCost: 200,
          currency: 'INR',
          location: 'Manali Bus Stand',
          completed: false,
        },
        {
          id: 'd1-s2',
          time: '11:00',
          title: 'Explore Old Manali',
          type: 'activity',
          durationMinutes: 120,
          description: 'Walk around the narrow lanes, browse local shops, and enjoy the bohemian vibe.',
          location: 'Old Manali',
          travelTimeFromPreviousMinutes: 20,
          completed: false,
        },
        {
          id: 'd1-s3',
          time: '13:30',
          title: 'Lunch at Cafe 1947',
          type: 'dining',
          durationMinutes: 90,
          description: 'Enjoy wood-fired pizzas and live music by the Manalsu River.',
          estimatedCost: 800,
          currency: 'INR',
          location: 'Cafe 1947',
          travelTimeFromPreviousMinutes: 10,
          completed: false,
        },
        {
          id: 'd1-s4',
          time: '16:00',
          title: 'Riverside Walk',
          type: 'activity',
          durationMinutes: 60,
          description: 'Take a leisurely stroll along the Beas river and soak in the views.',
          completed: false,
        }
      ],
    },
    {
      day: 2,
      title: 'Solang Valley & Vashisht',
      summary: 'A day of light adventure and natural hot springs.',
      stops: [
        {
          id: 'd2-s1',
          time: '09:00',
          title: 'Head to Solang Valley',
          type: 'transport',
          durationMinutes: 45,
          description: 'Take a shared taxi to Solang Valley.',
          estimatedCost: 500,
          currency: 'INR',
          completed: false,
        },
        {
          id: 'd2-s2',
          time: '10:00',
          title: 'Easy hike in Solang',
          type: 'activity',
          durationMinutes: 180,
          description: 'Explore the valley, take a short hike towards Anjani Mahadev temple.',
          completed: false,
        },
        {
          id: 'd2-s3',
          time: '14:00',
          title: 'Vashisht Hot Springs',
          type: 'activity',
          durationMinutes: 90,
          description: 'Relax in the natural hot springs and visit the Vashisht temple.',
          location: 'Vashisht Village',
          travelTimeFromPreviousMinutes: 45,
          completed: false,
        }
      ]
    }
  ],
};

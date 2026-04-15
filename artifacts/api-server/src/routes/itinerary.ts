import { Router, type IRouter } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";
import {
  GenerateTravelItineraryBody,
  GenerateTravelItineraryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function extractJson(content: string): unknown {
  try {
    return JSON.parse(content);
  } catch {
    const start = content.indexOf("{");
    const end = content.lastIndexOf("}");

    if (start === -1 || end === -1 || end <= start) {
      throw new Error("AI response did not contain JSON.");
    }

    return JSON.parse(content.slice(start, end + 1));
  }
}

router.post("/itinerary/generate", async (req, res): Promise<void> => {
  const parsed = GenerateTravelItineraryBody.safeParse(req.body);

  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid itinerary request");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const trip = parsed.data;
  const attractions =
    trip.preferredAttractions.length > 0
      ? trip.preferredAttractions.join(", ")
      : "No required attractions; choose the best fit for the destination.";

  const prompt = `
You are an expert Indian travel planner and personal travel concierge.

Create a complete, structured travel plan as valid JSON only. Do not include markdown, comments, or extra text.

CRITICAL RULES:
1. ALL costs MUST be in Indian Rupees (₹). Use ₹ symbol. Example: "₹3,500", "₹12,000-15,000", "₹800/person"
2. The itinerary MUST start from the departure location, including the journey to the destination (flight, train, cab details from ${trip.fromLocation})
3. For every activity, include specific local transportation options (cab, auto, metro, bus, rental bike etc.) with approximate costs in ₹
4. For every activity, provide 2-3 smart reminders that act like a real travel assistant guiding the traveler

Trip details:
- From location: ${trip.fromLocation}
- Destination: ${trip.destination}
- Number of days: ${trip.numberOfDays}
- Budget: ${trip.budget}
- Preferred attractions: ${attractions}
- Type of travel: ${trip.travelType}
- Vibe: ${trip.vibe || "Balanced local highlights with efficient routing"}
- Dietary preferences: ${trip.dietaryPreferences || "None specified"}

Requirements:
- Build a logical day-by-day plan starting from DAY 1 at the destination (departure travel captured in departureTravel section)
- Each activity must include the transportation mode, approximate travel time, AND cost in ₹
- Minimize backtracking; route activities geographically
- Recommend specific local restaurants with INR pricing
- Suggest 2-3 accommodation options with per-night cost in ₹
- Daily cost breakdowns must show ₹ amounts for food, transport, entry fees, and total
- Total estimated cost in ₹
- Smart reminders should include: when to leave (timing), what to carry, best time to visit, traffic warnings, booking requirements

Return exactly this JSON shape:
{
  "title": "string",
  "overview": "string",
  "departureTravel": {
    "fromCity": "${trip.fromLocation}",
    "toCity": "${trip.destination}",
    "mode": "string (e.g. Direct Flight / Train + Cab / connecting flight etc.)",
    "departureTime": "string (e.g. 06:00 AM)",
    "arrivalTime": "string (e.g. 10:30 AM)",
    "duration": "string (e.g. 4h 30min)",
    "estimatedCost": "string in ₹ (e.g. ₹8,500-12,000 per person)",
    "transitDetails": "string - detailed step-by-step travel instructions from origin to destination",
    "bookingTips": ["string", "string"],
    "arrivalPlan": "string - what to do immediately on arrival (transport from airport/station, sim card, currency, hotel check-in etc.)"
  },
  "accommodationOptions": [
    {
      "name": "string",
      "area": "string",
      "why": "string",
      "estimatedNightlyCost": "string in ₹"
    }
  ],
  "days": [
    {
      "day": 1,
      "theme": "string",
      "activities": [
        {
          "timeOfDay": "Morning",
          "title": "string",
          "details": "string - rich description of the activity",
          "travelTime": "string - approx time to reach from previous location",
          "transportation": "string - specific local transport mode (e.g. Grab cab, Blue Bird Taxi, Kuta-Seminyak shuttle bus)",
          "transportationCost": "string in ₹ (e.g. ₹150-200 by auto, ₹350-500 by Ola cab)",
          "proTip": "string - a useful insider tip",
          "reminders": [
            "Leave by [time] to avoid [traffic/crowds]",
            "Carry [items like tickets, sunscreen, water, ID, cash]",
            "Best time to arrive is [time] for [reason like fewer crowds, better light, cooler temperature]"
          ]
        }
      ],
      "dining": [
        {
          "name": "string",
          "meal": "string (Breakfast/Lunch/Dinner/Snack)",
          "localFlavor": "string - description of local specialties",
          "estimatedCost": "string in ₹ per person"
        }
      ],
      "leisure": ["string"],
      "costBreakdown": {
        "food": "string in ₹ (e.g. ₹800-1,200)",
        "transport": "string in ₹ (e.g. ₹400-600)",
        "entryFees": "string in ₹ (e.g. ₹500-800)",
        "total": "string in ₹ (e.g. ₹1,700-2,600)"
      }
    }
  ],
  "localExpertise": ["string - local tips, safety advice, cultural etiquette, crowd avoidance, best season info"],
  "totalEstimatedCost": "string in ₹ for the entire trip including flights/transport",
  "budgetFit": "string - clearly state whether the total fits the user's budget of ${trip.budget}"
}
`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 8192,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are a professional Indian travel planner. Always use Indian Rupees (₹) for all costs. Always respond with valid JSON matching the requested schema exactly. Include detailed transportation costs, smart reminders, and complete departure travel details.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("AI response was empty.");
    }

    const json = extractJson(content);
    const itinerary = GenerateTravelItineraryResponse.parse(json);
    res.json(itinerary);
  } catch (error) {
    req.log.error({ err: error }, "Failed to generate itinerary");
    res.status(500).json({
      error:
        "The itinerary could not be generated right now. Please try again with clearer trip details.",
    });
  }
});

export default router;

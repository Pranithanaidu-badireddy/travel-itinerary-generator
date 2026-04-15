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
You are an expert travel planner and itinerary generator.

Create a complete, structured travel plan as valid JSON only. Do not include markdown, comments, or extra text.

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
- Build a logical day-by-day plan with Morning, Afternoon, Evening, and Night entries for each day.
- Minimize backtracking and mention approximate travel times between locations.
- Recommend specific cafes/restaurants for local flavors and respect dietary preferences when provided.
- Suggest 2-3 accommodation options suited to the budget and travel type.
- Include leisure such as nightlife, beaches, viewpoints, markets, or hidden gems when relevant.
- Include best transportation methods, including apps, train/metro names, walking, taxis, or rideshare where appropriate.
- Include daily cost breakdowns for food, transport, entry fees, and total.
- Include local culture, safety, crowd-avoidance, and timing pro tips.
- Conclude with a total estimated cost summary and clearly state whether it fits the user's budget.
- Costs are approximate and should use the currency from the budget when possible.

Return exactly this JSON shape:
{
  "title": "string",
  "overview": "string",
  "accommodationOptions": [
    {
      "name": "string",
      "area": "string",
      "why": "string",
      "estimatedNightlyCost": "string"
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
          "details": "string",
          "travelTime": "string",
          "transportation": "string",
          "proTip": "string"
        },
        {
          "timeOfDay": "Afternoon",
          "title": "string",
          "details": "string",
          "travelTime": "string",
          "transportation": "string",
          "proTip": "string"
        },
        {
          "timeOfDay": "Evening",
          "title": "string",
          "details": "string",
          "travelTime": "string",
          "transportation": "string",
          "proTip": "string"
        },
        {
          "timeOfDay": "Night",
          "title": "string",
          "details": "string",
          "travelTime": "string",
          "transportation": "string",
          "proTip": "string"
        }
      ],
      "dining": [
        {
          "name": "string",
          "meal": "string",
          "localFlavor": "string",
          "estimatedCost": "string"
        }
      ],
      "leisure": ["string"],
      "costBreakdown": {
        "food": "string",
        "transport": "string",
        "entryFees": "string",
        "total": "string"
      }
    }
  ],
  "localExpertise": ["string"],
  "totalEstimatedCost": "string",
  "budgetFit": "string"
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
            "You create practical, locally informed travel itineraries. Always respond with valid JSON matching the requested schema.",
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

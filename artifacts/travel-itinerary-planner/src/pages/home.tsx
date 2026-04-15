import { useState } from "react";
import TripForm from "@/components/trip-form";
import ItineraryResult from "@/components/itinerary-result";
import { TravelPlan } from "@workspace/api-client-react";

export default function Home() {
  const [itinerary, setItinerary] = useState<TravelPlan | null>(null);

  if (itinerary) {
    return <ItineraryResult itinerary={itinerary} onReset={() => setItinerary(null)} />;
  }

  return (
    <div className="min-h-screen w-full relative flex flex-col">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/hero-bg.png)' }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-3xl text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4 tracking-tight drop-shadow-sm">
            NCPL Annual Trip Planner
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-sans font-light max-w-2xl mx-auto drop-shadow-sm">
            Your personal concierge for crafting extraordinary journeys. 
            Tell us your vision, and we'll curate a bespoke itinerary that inspires.
          </p>
        </div>

        <div className="w-full max-w-2xl bg-background/95 backdrop-blur-xl rounded-xl shadow-2xl p-6 md:p-10 border border-white/20">
          <TripForm onSuccess={setItinerary} />
        </div>
      </div>
    </div>
  );
}

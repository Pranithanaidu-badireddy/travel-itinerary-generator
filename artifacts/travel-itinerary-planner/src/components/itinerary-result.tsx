import { TravelPlan, ItineraryDay, AccommodationOption, DiningRecommendation } from "@workspace/api-client-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  CalendarDays, 
  Utensils, 
  Bed, 
  Compass, 
  ArrowLeft, 
  Clock, 
  Car, 
  Lightbulb,
  CreditCard,
  Coffee,
  Wine,
  Sun,
  Sunset,
  Moon
} from "lucide-react";

export default function ItineraryResult({ 
  itinerary, 
  onReset 
}: { 
  itinerary: TravelPlan;
  onReset: () => void;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-16 px-4 md:px-8 shadow-md">
        <div className="max-w-5xl mx-auto">
          <Button 
            variant="ghost" 
            className="text-primary-foreground/80 hover:text-white hover:bg-primary-foreground/10 mb-6 -ml-4"
            onClick={onReset}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Plan Another Trip
          </Button>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
            {itinerary.title}
          </h1>
          
          <p className="text-lg md:text-xl font-sans font-light text-primary-foreground/90 max-w-3xl leading-relaxed">
            {itinerary.overview}
          </p>

          <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-primary-foreground/20">
            <div className="flex items-center text-sm font-medium bg-primary-foreground/10 px-4 py-2 rounded-full">
              <CalendarDays className="mr-2 h-4 w-4 text-secondary" />
              {itinerary.days.length} Days
            </div>
            <div className="flex items-center text-sm font-medium bg-primary-foreground/10 px-4 py-2 rounded-full">
              <CreditCard className="mr-2 h-4 w-4 text-secondary" />
              {itinerary.totalEstimatedCost} ({itinerary.budgetFit})
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 md:px-8 mt-12">
        <Tabs defaultValue="itinerary" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 h-14 bg-muted/50 p-1">
            <TabsTrigger value="itinerary" className="text-base data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md transition-all">The Itinerary</TabsTrigger>
            <TabsTrigger value="stays" className="text-base data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md transition-all">Where to Stay</TabsTrigger>
            <TabsTrigger value="expertise" className="text-base data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md transition-all">Local Expertise</TabsTrigger>
          </TabsList>

          <TabsContent value="itinerary" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {itinerary.days.map((day) => (
              <DayCard key={day.day} day={day} />
            ))}
          </TabsContent>

          <TabsContent value="stays" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <h2 className="text-3xl font-serif text-primary mb-3">Curated Accommodations</h2>
              <p className="text-muted-foreground text-lg">Hand-selected properties that match your style and itinerary.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {itinerary.accommodationOptions.map((acc, i) => (
                <AccommodationCard key={i} acc={acc} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="expertise" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <h2 className="text-3xl font-serif text-primary mb-3">Insider Knowledge</h2>
              <p className="text-muted-foreground text-lg">Tips from our local experts to elevate your journey.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {itinerary.localExpertise.map((tip, i) => (
                <Card key={i} className="bg-accent/30 border-accent/50 shadow-sm">
                  <CardContent className="p-6 flex gap-4">
                    <Lightbulb className="h-6 w-6 text-secondary shrink-0 mt-1" />
                    <p className="text-foreground text-lg leading-relaxed">{tip}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function DayCard({ day }: { day: ItineraryDay }) {
  return (
    <div className="relative pl-4 md:pl-0">
      <div className="md:grid md:grid-cols-[180px_1fr] gap-8 items-start">
        {/* Day Header - Left column on desktop */}
        <div className="sticky top-6 mb-6 md:mb-0 text-left">
          <div className="inline-block md:block mb-2 md:mb-4">
            <span className="text-sm font-bold uppercase tracking-widest text-secondary mb-1 block">Day {day.day}</span>
            <h3 className="text-2xl font-serif text-primary font-semibold leading-tight">{day.theme}</h3>
          </div>
          <div className="hidden md:block text-sm text-muted-foreground p-4 bg-muted/30 rounded-lg border border-border/50">
            <div className="font-semibold text-primary mb-2">Daily Budget</div>
            <div className="space-y-1">
              <div className="flex justify-between"><span>Food</span><span>{day.costBreakdown.food}</span></div>
              <div className="flex justify-between"><span>Transport</span><span>{day.costBreakdown.transport}</span></div>
              <div className="flex justify-between"><span>Entry</span><span>{day.costBreakdown.entryFees}</span></div>
              <Separator className="my-2" />
              <div className="flex justify-between font-semibold text-primary"><span>Total</span><span>{day.costBreakdown.total}</span></div>
            </div>
          </div>
        </div>

        {/* Timeline - Right column on desktop */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-border/60">
          {day.activities.map((activity, i) => (
            <div key={i} className="relative flex items-start gap-6 group">
              <div className="absolute left-0 md:left-auto md:-ml-3 h-10 w-10 rounded-full bg-background border-2 border-secondary flex items-center justify-center z-10 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                {getTimeIcon(activity.timeOfDay)}
              </div>
              <div className="ml-14 md:ml-10 w-full pt-1">
                <Card className="border-border/60 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3 px-5 pt-5">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">
                          {activity.timeOfDay}
                        </span>
                        <CardTitle className="text-xl font-serif text-primary leading-tight">{activity.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="px-5 pb-5">
                    <p className="text-foreground/90 leading-relaxed mb-4">{activity.details}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center text-muted-foreground bg-muted/30 p-2 rounded-md">
                        <Clock className="w-4 h-4 mr-2 text-primary/60 shrink-0" />
                        <span>{activity.travelTime}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground bg-muted/30 p-2 rounded-md">
                        <Car className="w-4 h-4 mr-2 text-primary/60 shrink-0" />
                        <span className="truncate">{activity.transportation}</span>
                      </div>
                    </div>

                    {activity.proTip && (
                      <div className="mt-4 bg-accent/20 border border-accent/30 rounded-md p-3 flex gap-3 items-start">
                        <Lightbulb className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-sm italic text-foreground/80">{activity.proTip}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}

          {/* Dining Section */}
          {day.dining.length > 0 && (
            <div className="relative flex items-start gap-6 mt-10">
              <div className="absolute left-0 md:left-auto md:-ml-3 h-10 w-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 text-primary">
                <Utensils className="w-4 h-4" />
              </div>
              <div className="ml-14 md:ml-10 w-full pt-1">
                <h4 className="text-lg font-serif font-semibold text-primary mb-4">Culinary Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {day.dining.map((meal, i) => (
                    <Card key={i} className="bg-card shadow-sm border-border/50">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-semibold uppercase text-secondary">{meal.meal}</span>
                          <span className="text-xs font-medium bg-muted px-2 py-0.5 rounded-full">{meal.estimatedCost}</span>
                        </div>
                        <h5 className="font-semibold text-primary text-lg mb-1">{meal.name}</h5>
                        <p className="text-sm text-muted-foreground">{meal.localFlavor}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Leisure Section */}
          {day.leisure.length > 0 && (
            <div className="relative flex items-start gap-6 mt-10 pb-8">
              <div className="absolute left-0 md:left-auto md:-ml-3 h-10 w-10 rounded-full bg-background border-2 border-primary/50 flex items-center justify-center z-10 text-primary/70">
                <Compass className="w-4 h-4" />
              </div>
              <div className="ml-14 md:ml-10 w-full pt-1">
                <h4 className="text-lg font-serif font-semibold text-primary mb-3">At Your Leisure</h4>
                <ul className="space-y-2">
                  {day.leisure.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground/80">
                      <span className="text-secondary mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AccommodationCard({ acc }: { acc: AccommodationOption }) {
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 border-border/60">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div>
            <CardTitle className="text-2xl font-serif text-primary mb-2">{acc.name}</CardTitle>
            <CardDescription className="flex items-center text-sm font-medium">
              <MapPin className="w-3.5 h-3.5 mr-1 text-secondary" />
              {acc.area}
            </CardDescription>
          </div>
          <div className="text-right shrink-0">
            <span className="block text-lg font-bold text-primary">{acc.estimatedNightlyCost}</span>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Per Night</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="bg-muted/30 p-4 rounded-lg h-full border border-border/40">
          <p className="text-foreground/90 italic leading-relaxed">"{acc.why}"</p>
        </div>
      </CardContent>
    </Card>
  );
}

function getTimeIcon(timeOfDay: string) {
  switch (timeOfDay) {
    case 'Morning': return <Coffee className="w-4 h-4" />;
    case 'Afternoon': return <Sun className="w-4 h-4" />;
    case 'Evening': return <Sunset className="w-4 h-4" />;
    case 'Night': return <Moon className="w-4 h-4" />;
    default: return <Clock className="w-4 h-4" />;
  }
}

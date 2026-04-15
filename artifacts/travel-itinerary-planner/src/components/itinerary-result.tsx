import { TravelPlan, ItineraryDay, AccommodationOption, DepartureTravel } from "@workspace/api-client-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  CalendarDays, 
  Utensils, 
  Compass, 
  ArrowLeft, 
  Clock, 
  Car, 
  Lightbulb,
  CreditCard,
  Coffee,
  Sun,
  Sunset,
  Moon,
  Plane,
  Train,
  Bell,
  IndianRupee,
  Navigation,
  BookOpen,
  ArrowRight,
  CheckCircle2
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
            data-testid="button-plan-another"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Plan Another Trip
          </Button>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight" data-testid="text-plan-title">
            {itinerary.title}
          </h1>
          
          <p className="text-lg md:text-xl font-sans font-light text-primary-foreground/90 max-w-3xl leading-relaxed" data-testid="text-plan-overview">
            {itinerary.overview}
          </p>

          <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-primary-foreground/20">
            <div className="flex items-center text-sm font-medium bg-primary-foreground/10 px-4 py-2 rounded-full">
              <CalendarDays className="mr-2 h-4 w-4 text-secondary" />
              {itinerary.days.length} Days
            </div>
            <div className="flex items-center text-sm font-medium bg-primary-foreground/10 px-4 py-2 rounded-full">
              <IndianRupee className="mr-2 h-4 w-4 text-secondary" />
              {itinerary.totalEstimatedCost}
            </div>
            <div className="flex items-center text-sm font-medium bg-primary-foreground/10 px-4 py-2 rounded-full">
              <CreditCard className="mr-2 h-4 w-4 text-secondary" />
              {itinerary.budgetFit}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 md:px-8 mt-12">
        <Tabs defaultValue="departure" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-12 h-14 bg-muted/50 p-1">
            <TabsTrigger value="departure" className="text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md transition-all">Getting There</TabsTrigger>
            <TabsTrigger value="itinerary" className="text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md transition-all">Itinerary</TabsTrigger>
            <TabsTrigger value="stays" className="text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md transition-all">Where to Stay</TabsTrigger>
            <TabsTrigger value="expertise" className="text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md transition-all">Local Tips</TabsTrigger>
          </TabsList>

          {/* Getting There Tab */}
          <TabsContent value="departure" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <h2 className="text-3xl font-serif text-primary mb-3">Getting There</h2>
              <p className="text-muted-foreground text-lg">Everything you need for the journey from your starting point.</p>
            </div>
            {itinerary.departureTravel ? (
              <DepartureTravelCard travel={itinerary.departureTravel} />
            ) : (
              <Card className="border-border/50 shadow-sm">
                <CardContent className="p-8 text-center text-muted-foreground">
                  <Plane className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p>Departure travel details are included in your itinerary overview above.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Itinerary Tab */}
          <TabsContent value="itinerary" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {itinerary.days.map((day) => (
              <DayCard key={day.day} day={day} />
            ))}
          </TabsContent>

          {/* Stays Tab */}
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

          {/* Local Expertise Tab */}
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

function DepartureTravelCard({ travel }: { travel: DepartureTravel }) {
  return (
    <div className="space-y-6">
      {/* Journey Overview */}
      <Card className="border-secondary/30 shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="text-center">
              <p className="text-xs uppercase tracking-wider text-primary-foreground/70 mb-1">From</p>
              <p className="text-xl font-serif font-bold">{travel.fromCity}</p>
              <p className="text-sm text-primary-foreground/80 mt-1">{travel.departureTime}</p>
            </div>
            <div className="flex flex-col items-center gap-1 flex-1 min-w-24">
              <div className="flex items-center gap-2 w-full">
                <div className="flex-1 h-px bg-secondary/60"></div>
                <Plane className="w-5 h-5 text-secondary" />
                <div className="flex-1 h-px bg-secondary/60"></div>
              </div>
              <p className="text-xs text-primary-foreground/70">{travel.duration}</p>
              <Badge className="bg-secondary text-secondary-foreground text-xs">{travel.mode}</Badge>
            </div>
            <div className="text-center">
              <p className="text-xs uppercase tracking-wider text-primary-foreground/70 mb-1">To</p>
              <p className="text-xl font-serif font-bold">{travel.toCity}</p>
              <p className="text-sm text-primary-foreground/80 mt-1">{travel.arrivalTime}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-primary-foreground/20 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium">Estimated Cost: <span className="font-bold text-secondary">{travel.estimatedCost}</span></span>
          </div>
        </div>
        
        <CardContent className="p-6 space-y-6">
          {/* Transit Details */}
          <div>
            <h4 className="font-semibold text-primary flex items-center gap-2 mb-3 text-lg">
              <Navigation className="w-5 h-5 text-secondary" />
              Step-by-Step Travel Instructions
            </h4>
            <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
              <p className="text-foreground/90 leading-relaxed">{travel.transitDetails}</p>
            </div>
          </div>

          {/* Booking Tips */}
          {travel.bookingTips.length > 0 && (
            <div>
              <h4 className="font-semibold text-primary flex items-center gap-2 mb-3 text-lg">
                <BookOpen className="w-5 h-5 text-secondary" />
                Booking Tips
              </h4>
              <ul className="space-y-2">
                {travel.bookingTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-secondary mt-1 shrink-0" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Arrival Plan */}
          <div>
            <h4 className="font-semibold text-primary flex items-center gap-2 mb-3 text-lg">
              <ArrowRight className="w-5 h-5 text-secondary" />
              On Arrival
            </h4>
            <div className="bg-accent/20 border border-accent/40 rounded-lg p-4">
              <p className="text-foreground/90 leading-relaxed">{travel.arrivalPlan}</p>
            </div>
          </div>
        </CardContent>
      </Card>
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
            <div className="font-semibold text-primary mb-2 flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5" />
              Daily Budget
            </div>
            <div className="space-y-1">
              <div className="flex justify-between"><span>Food</span><span className="font-medium">{day.costBreakdown.food}</span></div>
              <div className="flex justify-between"><span>Transport</span><span className="font-medium">{day.costBreakdown.transport}</span></div>
              <div className="flex justify-between"><span>Entry</span><span className="font-medium">{day.costBreakdown.entryFees}</span></div>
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
                  <CardContent className="px-5 pb-5 space-y-4">
                    <p className="text-foreground/90 leading-relaxed">{activity.details}</p>
                    
                    {/* Transport Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                      <div className="flex items-center text-muted-foreground bg-muted/30 p-2 rounded-md">
                        <Clock className="w-4 h-4 mr-2 text-primary/60 shrink-0" />
                        <span>{activity.travelTime}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground bg-muted/30 p-2 rounded-md">
                        <Car className="w-4 h-4 mr-2 text-primary/60 shrink-0" />
                        <span className="truncate">{activity.transportation}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground bg-secondary/10 border border-secondary/20 p-2 rounded-md">
                        <IndianRupee className="w-4 h-4 mr-1 text-secondary shrink-0" />
                        <span className="font-medium text-secondary truncate">{activity.transportationCost}</span>
                      </div>
                    </div>

                    {/* Pro Tip */}
                    {activity.proTip && (
                      <div className="bg-accent/20 border border-accent/30 rounded-md p-3 flex gap-3 items-start">
                        <Lightbulb className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <p className="text-sm italic text-foreground/80">{activity.proTip}</p>
                      </div>
                    )}

                    {/* Smart Reminders */}
                    {activity.reminders && activity.reminders.length > 0 && (
                      <div className="border border-primary/20 rounded-md p-3 bg-primary/5">
                        <div className="flex items-center gap-2 mb-2">
                          <Bell className="w-4 h-4 text-primary" />
                          <span className="text-xs font-bold uppercase tracking-wider text-primary">Smart Reminders</span>
                        </div>
                        <ul className="space-y-1.5">
                          {activity.reminders.map((reminder, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-foreground/80">
                              <span className="text-primary mt-1 shrink-0">•</span>
                              <span className="leading-snug">{reminder}</span>
                            </li>
                          ))}
                        </ul>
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
                          <span className="text-xs font-medium bg-secondary/10 text-secondary px-2 py-0.5 rounded-full flex items-center gap-0.5">
                            <IndianRupee className="w-3 h-3" />{meal.estimatedCost.replace(/₹/g, "")}
                          </span>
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
            <div className="text-lg font-bold text-secondary flex items-center gap-0.5 justify-end">
              <IndianRupee className="w-4 h-4" />{acc.estimatedNightlyCost.replace(/₹/g, "")}
            </div>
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

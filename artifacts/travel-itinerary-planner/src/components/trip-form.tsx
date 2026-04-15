import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  GenerateItineraryRequestTravelType,
  useGenerateTravelItinerary
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Sparkles, MapPin, Calendar, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ATTRACTION_OPTIONS = [
  "Culture & Museums",
  "Food & Culinary",
  "Nature & Outdoors",
  "Shopping",
  "History & Architecture",
  "Nightlife",
  "Relaxation & Spa",
  "Adventure Sports"
];

const formSchema = z.object({
  fromLocation: z.string().min(2, "Please enter your departure city"),
  destination: z.string().min(2, "Please enter your destination"),
  numberOfDays: z.coerce.number().min(1).max(21),
  budget: z.string().min(1, "Please specify a budget"),
  travelType: z.enum([
    GenerateItineraryRequestTravelType.Luxury,
    GenerateItineraryRequestTravelType.Budget,
    GenerateItineraryRequestTravelType.Adventure,
    GenerateItineraryRequestTravelType.Family,
    GenerateItineraryRequestTravelType.Solo,
    GenerateItineraryRequestTravelType.Couple,
  ]),
  preferredAttractions: z.array(z.string()).min(1, "Select at least one interest"),
  vibe: z.string().optional(),
  dietaryPreferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function TripForm({ onSuccess }: { onSuccess: (data: any) => void }) {
  const { toast } = useToast();
  const generateItinerary = useGenerateTravelItinerary();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fromLocation: "",
      destination: "",
      numberOfDays: 5,
      budget: "$$$",
      travelType: GenerateItineraryRequestTravelType.Couple,
      preferredAttractions: [],
      vibe: "",
      dietaryPreferences: "",
    },
  });

  function onSubmit(values: FormValues) {
    generateItinerary.mutate(
      { data: values },
      {
        onSuccess: (data) => {
          onSuccess(data);
        },
        onError: (error) => {
          toast({
            title: "Something went wrong",
            description: "We couldn't generate your itinerary. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="fromLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-secondary" /> 
                  Departing From
                </FormLabel>
                <FormControl>
                  <Input placeholder="e.g. New York, NY" className="bg-white/50 focus:bg-white transition-colors" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="destination"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-secondary" /> 
                  Destination
                </FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Kyoto, Japan" className="bg-white/50 focus:bg-white transition-colors" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="numberOfDays"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-secondary" />
                  Duration (Days)
                </FormLabel>
                <FormControl>
                  <Input type="number" min={1} max={21} className="bg-white/50 focus:bg-white transition-colors" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="budget"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-medium flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-secondary" />
                  Budget Level
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-white/50 focus:bg-white transition-colors">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="$">$ (Value)</SelectItem>
                    <SelectItem value="$$">$$ (Moderate)</SelectItem>
                    <SelectItem value="$$$">$$$ (Premium)</SelectItem>
                    <SelectItem value="$$$$">$$$$ (Luxury)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-4">
          <FormField
            control={form.control}
            name="travelType"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="text-primary font-medium">Travel Style</FormLabel>
                <FormControl>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.values(GenerateItineraryRequestTravelType).map((type) => (
                      <div key={type} className="flex items-center space-x-2 bg-white/40 p-3 rounded-md border border-border/50 hover:bg-white/60 transition-colors">
                        <Checkbox 
                          id={`type-${type}`}
                          checked={field.value === type}
                          onCheckedChange={() => field.onChange(type)}
                          className="data-[state=checked]:bg-secondary data-[state=checked]:text-secondary-foreground"
                        />
                        <label 
                          htmlFor={`type-${type}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {type}
                        </label>
                      </div>
                    ))}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="preferredAttractions"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="text-primary font-medium text-base">Interests & Attractions</FormLabel>
                <FormDescription className="text-muted-foreground">
                  Select what you'd like to experience on this trip.
                </FormDescription>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {ATTRACTION_OPTIONS.map((item) => (
                  <FormField
                    key={item}
                    control={form.control}
                    name="preferredAttractions"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={item}
                          className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-border/50 p-3 bg-white/40 hover:bg-white/60 transition-colors"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, item])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== item
                                      )
                                    )
                              }}
                              className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                            />
                          </FormControl>
                          <FormLabel className="font-normal text-sm cursor-pointer w-full">
                            {item}
                          </FormLabel>
                        </FormItem>
                      )
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border/50">
          <FormField
            control={form.control}
            name="vibe"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-medium">Desired Vibe</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="e.g. Relaxed, fast-paced, romantic" 
                    className="bg-white/50 focus:bg-white transition-colors" 
                    {...field} 
                    value={field.value || ""} 
                  />
                </FormControl>
                <FormDescription className="text-xs">How do you want the trip to feel?</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dietaryPreferences"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-primary font-medium">Dietary Preferences</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="e.g. Vegetarian, no seafood" 
                    className="bg-white/50 focus:bg-white transition-colors" 
                    {...field} 
                    value={field.value || ""} 
                  />
                </FormControl>
                <FormDescription className="text-xs">Any restrictions we should know about?</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="pt-6 flex justify-end">
          <Button 
            type="submit" 
            size="lg" 
            disabled={generateItinerary.isPending}
            className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-lg px-8 h-14 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            {generateItinerary.isPending ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Crafting Your Journey...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Itinerary
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}

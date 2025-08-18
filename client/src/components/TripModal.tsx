import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CountrySelect } from "./CountrySelect";
import { StateSelect } from "./StateSelect";
import { FlexibleDateInput, type DatePrecision } from "./FlexibleDateInput";
import { ItineraryManager } from "./ItineraryManager";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTripSchema, type InsertTrip, type Trip, type ItineraryItem } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

interface TripModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trip?: Trip | null;
  defaultStatus?: "Past" | "Upcoming" | "Planned" | "Lived";
}

export function TripModal({ open, onOpenChange, trip, defaultStatus }: TripModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [country, setCountry] = useState("United States");
  const [countryCode, setCountryCode] = useState("US");
  const [state, setState] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startDatePrecision, setStartDatePrecision] = useState<DatePrecision>("full");
  const [endDatePrecision, setEndDatePrecision] = useState<DatePrecision>("full");
  const [notes, setNotes] = useState("");
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
  const [imageUrl, setImageUrl] = useState(""); // State for the image URL

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<InsertTrip>({
    resolver: zodResolver(insertTripSchema),
    defaultValues: {
      title: "",
      address: "",
      city: "",
      country: "",
      countryCode: "",
      state: "",
      status: defaultStatus || "Planned",
      startDate: "",
      endDate: "",
      imageUrl: "", // Add imageUrl to default values
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertTrip) => {
      const response = await apiRequest("POST", "/api/trips", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
      toast({
        title: "Success",
        description: "Trip created successfully!",
      });
      onOpenChange(false);
      reset();
      setCountry("United States");
      setCountryCode("US");
      setState("");
      setStartDate("");
      setEndDate("");
      setStartDatePrecision("full");
      setEndDatePrecision("full");
      setNotes("");
      setImageUrl(""); // Reset imageUrl
      setItinerary([]);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create trip. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: InsertTrip) => {
      const response = await apiRequest("PUT", `/api/trips/${trip!.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
      toast({
        title: "Success",
        description: "Trip updated successfully!",
      });
      onOpenChange(false);
      reset();
      setCountry("United States");
      setCountryCode("US");
      setState("");
      setStartDate("");
      setEndDate("");
      setStartDatePrecision("full");
      setEndDatePrecision("full");
      setNotes("");
      setImageUrl(""); // Reset imageUrl
      setItinerary([]);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update trip. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (trip) {
      setValue("title", trip.title);
      setValue("address", trip.address || "");
      setValue("city", trip.city);
      setValue("country", trip.country);
      setValue("countryCode", trip.countryCode);
      setValue("state", trip.state || "");
      setValue("status", trip.status as "Past" | "Upcoming" | "Planned" | "Lived");
      setValue("startDate", trip.startDate || "");
      setValue("endDate", trip.endDate || "");
      setValue("notes", trip.notes || "");
      setValue("itinerary", (trip.itinerary as ItineraryItem[]) || []);
      setValue("imageUrl", trip.imageUrl || ""); // Set imageUrl from trip data
      setCountry(trip.country);
      setCountryCode(trip.countryCode);
      setState(trip.state || "");
      setStartDate(trip.startDate || "");
      setEndDate(trip.endDate || "");
      setStartDatePrecision((trip.startDatePrecision as DatePrecision) || "full");
      setEndDatePrecision((trip.endDatePrecision as DatePrecision) || "full");
      setNotes(trip.notes || "");
      setImageUrl(trip.imageUrl || ""); // Set imageUrl state
      setItinerary((trip.itinerary as ItineraryItem[]) || []);
    } else {
      reset({
        title: "",
        address: "",
        city: "",
        country: "",
        countryCode: "",
        state: "",
        status: defaultStatus || "Planned",
        startDate: "",
        endDate: "",
        imageUrl: "", // Reset imageUrl in default values
      });
      setCountry("United States");
      setCountryCode("US");
      setState("");
      setStartDate("");
      setEndDate("");
      setStartDatePrecision("full");
      setEndDatePrecision("full");
      setNotes("");
      setImageUrl(""); // Reset imageUrl state
      setItinerary([]);
    }
  }, [trip, setValue, reset, defaultStatus]);

  const onSubmit = (data: InsertTrip) => {
    const tripData = {
      ...data,
      country,
      countryCode,
      state: countryCode === "US" ? state : undefined,
      startDate,
      endDate,
      startDatePrecision,
      endDatePrecision,
      notes,
      itinerary,
      imageUrl, // Include imageUrl in the submitted data
    };

    if (trip) {
      updateMutation.mutate(tripData);
    } else {
      createMutation.mutate(tripData);
    }
  };

  const handleCountryChange = (countryName: string, code: string) => {
    setCountry(countryName);
    setCountryCode(code);
    setValue("country", countryName);
    setValue("countryCode", code);

    // Clear state when changing away from US
    if (code !== "US") {
      setState("");
      setValue("state", "");
    }
  };

  const handleStateChange = (stateValue: string) => {
    setState(stateValue);
    setValue("state", stateValue);
  };

  const handleStartDateChange = (dateValue: string, precision: DatePrecision) => {
    setStartDate(dateValue);
    setStartDatePrecision(precision);
    setValue("startDate", dateValue);
    setValue("startDatePrecision", precision);
  };

  const handleEndDateChange = (dateValue: string, precision: DatePrecision) => {
    setEndDate(dateValue);
    setEndDatePrecision(precision);
    setValue("endDate", dateValue);
    setValue("endDatePrecision", precision);
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
        setValue("imageUrl", reader.result as string); // Update form value
      };
      reader.readAsDataURL(file);
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {trip ? "Edit Trip" : (defaultStatus === "Lived" ? "Add New Lived Location" : "Add New Trip")}
          </DialogTitle>
          <DialogDescription>
            {trip ? "Update your trip details below." : (defaultStatus === "Lived" ? "Fill in the details for another place you've lived." : "Fill in the details for your new trip.")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* 1. Trip Title */}
          <div>
            <Label htmlFor="title">
              Trip Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="title"
              {...register("title")}
              placeholder="e.g., Summer Vacation in Italy"
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && (
              <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>
            )}
          </div>

          {/* 8. Trip Image Upload */}
          <div>
            <Label htmlFor="image">Trip Image</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="file:border file:bg-slate-100 file:text-slate-600 file:rounded-md file:px-3 file:py-1 file:cursor-pointer hover:file:bg-slate-200"
            />
            {imageUrl && (
              <div className="mt-2">
                <Label>Preview:</Label>
                <img src={imageUrl} alt="Trip preview" className="max-w-full max-h-40 rounded-md mt-1" />
              </div>
            )}
          </div>

          {/* 2. Start Date, End Date, and Trip Status */}
          {defaultStatus === "Lived" && !trip ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <FlexibleDateInput
                  label="Start Date"
                  value={startDate}
                  onChange={handleStartDateChange}
                  placeholder="e.g., January 2024, Jan 15 2024, or 2024"
                />
                <FlexibleDateInput
                  label="End Date"
                  value={endDate}
                  onChange={handleEndDateChange}
                  placeholder="e.g., January 2024, Jan 15 2024, or 2024"
                />
              </div>
              <div>
                <Label htmlFor="status">
                  Status <span className="text-red-500">*</span>
                </Label>
                <Select
                  onValueChange={(value) => setValue("status", value as "Past" | "Upcoming" | "Planned" | "Lived")}
                  value={watch("status")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Planned">Planned</SelectItem>
                    <SelectItem value="Upcoming">Upcoming</SelectItem>
                    <SelectItem value="Past">Past</SelectItem>
                    <SelectItem value="Lived">Lived</SelectItem>
                  </SelectContent>
                </Select>
                {errors.status && (
                  <p className="text-sm text-red-500 mt-1">{errors.status.message}</p>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4">
                <FlexibleDateInput
                  label="Start Date"
                  value={startDate}
                  onChange={handleStartDateChange}
                  placeholder="e.g., January 2024, Jan 15 2024, or 2024"
                />
                <FlexibleDateInput
                  label="End Date"
                  value={endDate}
                  onChange={handleEndDateChange}
                  placeholder="e.g., January 2024, Jan 15 2024, or 2024"
                />
              </div>
              <div>
                <Label htmlFor="status">
                  Trip Status <span className="text-red-500">*</span>
                </Label>
                <Select
                  onValueChange={(value) => setValue("status", value as "Past" | "Upcoming" | "Planned" | "Lived")}
                  value={watch("status")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Planned">Planned</SelectItem>
                    <SelectItem value="Upcoming">Upcoming</SelectItem>
                    <SelectItem value="Past">Past</SelectItem>
                    <SelectItem value="Lived">Lived</SelectItem>
                  </SelectContent>
                </Select>
                {errors.status && (
                  <p className="text-sm text-red-500 mt-1">{errors.status.message}</p>
                )}
              </div>
            </>
          )}

          {/* 4. Address */}
          <div>
            <Label htmlFor="address">
              Address <span className="text-slate-400">(Optional)</span>
            </Label>
            <Input
              id="address"
              {...register("address")}
              placeholder="e.g., Via del Corso, 123"
            />
          </div>

          {/* 5. City, State (if US), and Country */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">
                  City <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="city"
                  {...register("city")}
                  placeholder="e.g., Rome"
                  className={errors.city ? "border-red-500" : ""}
                />
                {errors.city && (
                  <p className="text-sm text-red-500 mt-1">{errors.city.message}</p>
                )}
              </div>
              {countryCode === "US" && (
                <div>
                  <Label htmlFor="state">
                    State <span className="text-red-500">*</span>
                  </Label>
                  <StateSelect
                    value={state}
                    onValueChange={handleStateChange}
                    placeholder="Select a state..."
                  />
                  {errors.state && (
                    <p className="text-sm text-red-500 mt-1">{errors.state.message}</p>
                  )}
                </div>
              )}
            </div>
            <div>
              <Label htmlFor="country">
                Country <span className="text-red-500">*</span>
              </Label>
              <CountrySelect
                value={country}
                onValueChange={handleCountryChange}
                placeholder="Select a country..."
                disabled={isLoading}
              />
              {errors.country && (
                <p className="text-sm text-red-500 mt-1">{errors.country.message}</p>
              )}
            </div>
          </div>

          {/* 6. Notes Section */}
          <div>
            <Label htmlFor="notes">
              Notes <span className="text-slate-400">(Optional)</span>
            </Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes about your trip..."
              rows={3}
            />
          </div>

          {/* 7. Itinerary Section */}
          {watch("status") !== "Lived" && (
            <div>
              <Label className="text-base font-medium">Itinerary</Label>
              <p className="text-sm text-slate-500 mb-3">
                Add multiple places you plan to visit during your trip.
              </p>
              <ItineraryManager
                itinerary={itinerary}
                onUpdateItinerary={setItinerary}
                tripCountry={country}
                tripCountryCode={countryCode}
              />
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : trip ? "Update Trip" : "Save Trip"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
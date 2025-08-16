import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CountrySelect } from "./CountrySelect";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTripSchema, type InsertTrip, type Trip } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

interface TripModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trip?: Trip | null;
}

export function TripModal({ open, onOpenChange, trip }: TripModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [country, setCountry] = useState("");
  const [countryCode, setCountryCode] = useState("");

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
      status: "Planned",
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
      setCountry("");
      setCountryCode("");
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
      setCountry("");
      setCountryCode("");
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
      setValue("status", trip.status as "Past" | "Upcoming" | "Planned");
      setCountry(trip.country);
      setCountryCode(trip.countryCode);
    } else {
      reset();
      setCountry("");
      setCountryCode("");
    }
  }, [trip, setValue, reset]);

  const onSubmit = (data: InsertTrip) => {
    const tripData = {
      ...data,
      country,
      countryCode,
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
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {trip ? "Edit Trip" : "Add New Trip"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

          <div>
            <Label htmlFor="status">
              Trip Status <span className="text-red-500">*</span>
            </Label>
            <Select
              onValueChange={(value) => setValue("status", value as "Past" | "Upcoming" | "Planned")}
              value={watch("status")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Planned">Planned</SelectItem>
                <SelectItem value="Upcoming">Upcoming</SelectItem>
                <SelectItem value="Past">Past</SelectItem>
              </SelectContent>
            </Select>
            {errors.status && (
              <p className="text-sm text-red-500 mt-1">{errors.status.message}</p>
            )}
          </div>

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

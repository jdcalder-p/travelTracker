import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Trip, InsertTrip, UpdateTrip } from "@shared/schema";

// Query hooks
export function useTrips() {
  return useQuery<Trip[]>({
    queryKey: ["/api/trips"],
  });
}

export function useTrip(id: string) {
  return useQuery<Trip>({
    queryKey: ["/api/trips", id],
  });
}

// Mutation hooks
export function useCreateTrip() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (trip: InsertTrip) => {
      return apiRequest("/api/trips", {
        method: "POST",
        body: JSON.stringify(trip),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
    },
  });
}

export function useUpdateTrip() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (trip: UpdateTrip & { id: string }) => {
      const { id, ...updateData } = trip;
      return apiRequest(`/api/trips/${id}`, {
        method: "PUT",
        body: JSON.stringify(updateData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
    },
  });
}

export function useDeleteTrip() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      return apiRequest(`/api/trips/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
    },
  });
}

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { TripModal } from "./TripModal";
import { ItineraryItemModal } from "./ItineraryItemModal";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Trip, ItineraryItem } from "@shared/schema";

export function ModalHandler() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode');
  const tripId = searchParams.get('tripId');
  const editingItemId = searchParams.get('editingItemId');
  const tripCountry = searchParams.get('tripCountry') || 'United States';
  const tripCountryCode = searchParams.get('tripCountryCode') || 'US';

  const [showTripModal, setShowTripModal] = useState(false);
  const [showItineraryModal, setShowItineraryModal] = useState(false);

  // Fetch trip data if tripId is provided
  const { data: trip } = useQuery<Trip>({
    queryKey: ["trip", tripId],
    queryFn: () => apiRequest(`/api/trips/${tripId}`),
    enabled: !!tripId
  });

  // Find the editing item if editingItemId is provided
  const editingItem = editingItemId && trip?.itinerary 
    ? trip.itinerary.find((item: ItineraryItem) => item.id === editingItemId)
    : null;

  useEffect(() => {
    if (mode === 'trip' && tripId) {
      setShowTripModal(true);
    } else if (mode === 'itinerary' && tripId) {
      setShowItineraryModal(true);
    }
  }, [mode, tripId]);

  const handleTripModalClose = () => {
    setShowTripModal(false);
    window.close();
  };

  const handleItineraryModalClose = () => {
    setShowItineraryModal(false);
    window.close();
  };

  const handleItinerarySave = (item: ItineraryItem) => {
    // Update the trip's itinerary
    if (trip) {
      const updatedItinerary = editingItem 
        ? trip.itinerary?.map((existingItem: ItineraryItem) => 
            existingItem.id === item.id ? item : existingItem
          ) || []
        : [...(trip.itinerary || []), item];

      // Make API call to update the trip
      apiRequest(`/api/trips/${tripId}`, {
        method: 'PUT',
        body: JSON.stringify({
          ...trip,
          itinerary: updatedItinerary
        })
      }).then(() => {
        window.close();
      });
    }
  };

  return (
    <>
      {showTripModal && trip && (
        <TripModal
          open={showTripModal}
          onOpenChange={handleTripModalClose}
          trip={trip}
        />
      )}
      
      {showItineraryModal && tripId && (
        <ItineraryItemModal
          open={showItineraryModal}
          onOpenChange={handleItineraryModalClose}
          onSave={handleItinerarySave}
          item={editingItem}
          defaultCountry={tripCountry}
          defaultCountryCode={tripCountryCode}
        />
      )}
    </>
  );
}

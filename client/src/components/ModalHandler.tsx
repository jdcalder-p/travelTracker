
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { TripModal } from "./TripModal";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Trip } from "@shared/schema";

export function ModalHandler() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode');
  const tripId = searchParams.get('tripId');
  const [showTripModal, setShowTripModal] = useState(false);

  // Fetch trip data if tripId is provided
  const { data: trip } = useQuery<Trip>({
    queryKey: ["trip", tripId],
    queryFn: () => apiRequest(`/api/trips/${tripId}`),
    enabled: !!tripId
  });

  useEffect(() => {
    if (mode === 'trip' && tripId) {
      setShowTripModal(true);
    }
  }, [mode, tripId]);

  const handleTripModalClose = () => {
    setShowTripModal(false);
    window.close();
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
    </>
  );
}

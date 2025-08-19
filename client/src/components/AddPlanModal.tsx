import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CarRentalModal } from "./CarRentalModal";
import { ConcertModal } from "./ConcertModal";
import { CruiseModal } from "./CruiseModal";
import { DirectionsModal } from "./DirectionsModal";
import { FerryModal } from "./FerryModal";
import { NoteModal } from "./NoteModal";
import { MeetingModal } from "./MeetingModal";
import { ParkingModal } from "./ParkingModal";
import { RailModal } from "./RailModal";
import { RestaurantModal } from "./RestaurantModal";
import { TheaterModal } from "./TheaterModal";
import { TourModal } from "./TourModal";
import { TransportationModal } from "./TransportationModal";
import { ActivityModal } from "./ActivityModal";
import { LodgingModal } from "./LodgingModal";
import { 
  Car, 
  Music, 
  Ship, 
  Navigation, 
  Anchor, 
  Map, 
  Users, 
  FileText, 
  ParkingCircle, 
  Train, 
  Utensils, 
  Theater, 
  Camera,
  Bus,
  Calendar,
  Hotel
} from "lucide-react";

interface AddPlanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

const planTypes = [
  { id: "activity", label: "Activity", icon: Calendar },
  { id: "car-rental", label: "Car Rental", icon: Car },
  { id: "concert", label: "Concert", icon: Music },
  { id: "cruise", label: "Cruise", icon: Ship },
  { id: "directions", label: "Directions", icon: Navigation },
  { id: "ferry", label: "Ferry", icon: Anchor },
  { id: "lodging", label: "Lodging", icon: Hotel },
  { id: "map", label: "Map", icon: Map },
  { id: "meeting", label: "Meeting", icon: Users },
  { id: "note", label: "Note", icon: FileText },
  { id: "parking", label: "Parking", icon: ParkingCircle },
  { id: "rail", label: "Rail", icon: Train },
  { id: "restaurant", label: "Restaurant", icon: Utensils },
  { id: "theater", label: "Theater", icon: Theater },
  { id: "tour", label: "Tour", icon: Camera },
  { id: "transportation", label: "Transportation", icon: Bus },
];

export function AddPlanModal({ open, onOpenChange, tripId }: AddPlanModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [activityModalOpen, setActivityModalOpen] = useState(false);
  const [carRentalModalOpen, setCarRentalModalOpen] = useState(false);
  const [concertModalOpen, setConcertModalOpen] = useState(false);
  const [cruiseModalOpen, setCruiseModalOpen] = useState(false);
  const [directionsModalOpen, setDirectionsModalOpen] = useState(false);
  const [ferryModalOpen, setFerryModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [meetingModalOpen, setMeetingModalOpen] = useState(false);
  const [parkingModalOpen, setParkingModalOpen] = useState(false);
  const [railModalOpen, setRailModalOpen] = useState(false);
  const [restaurantModalOpen, setRestaurantModalOpen] = useState(false);
  const [theaterModalOpen, setTheaterModalOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [transportationModalOpen, setTransportationModalOpen] = useState(false);
  const [lodgingModalOpen, setLodgingModalOpen] = useState(false);

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);

    if (planId === "activity") {
      onOpenChange(false);
      setActivityModalOpen(true);
    } else if (planId === "car-rental") {
      onOpenChange(false);
      setCarRentalModalOpen(true);
    } else if (planId === "concert") {
      onOpenChange(false);
      setConcertModalOpen(true);
    } else if (planId === "cruise") {
      onOpenChange(false);
      setCruiseModalOpen(true);
    } else if (planId === "directions") {
      onOpenChange(false);
      setDirectionsModalOpen(true);
    } else if (planId === "ferry") {
      onOpenChange(false);
      setFerryModalOpen(true);
    } else if (planId === "note") {
      onOpenChange(false);
      setNoteModalOpen(true);
    } else if (planId === "meeting") {
      onOpenChange(false);
      setMeetingModalOpen(true);
    } else if (planId === "parking") {
      onOpenChange(false);
      setParkingModalOpen(true);
    } else if (planId === "rail") {
      onOpenChange(false);
      setRailModalOpen(true);
    } else if (planId === "restaurant") {
      onOpenChange(false);
      setRestaurantModalOpen(true);
    } else if (planId === "theater") {
      onOpenChange(false);
      setTheaterModalOpen(true);
    } else if (planId === "tour") {
      onOpenChange(false);
      setTourModalOpen(true);
    } else if (planId === "transportation") {
      onOpenChange(false);
      setTransportationModalOpen(true);
    } else if (planId === "lodging") {
      onOpenChange(false);
      setLodgingModalOpen(true);
    }
    else {
      // Here you can add logic to handle other plan types
      console.log(`Selected plan: ${planId} for trip: ${tripId}`);
      // For now, just close the modal
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add to Trip</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4">
          {planTypes.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={plan.id}
                className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/20"
                onClick={() => handlePlanSelect(plan.id)}
              >
                <CardContent className="p-4 flex items-center space-x-3">
                  <IconComponent className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium truncate">{plan.label}</span>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex justify-end pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
        </div>
      </DialogContent>

      <CarRentalModal
        open={carRentalModalOpen}
        onOpenChange={setCarRentalModalOpen}
        tripId={tripId}
      />

      <ConcertModal
        open={concertModalOpen}
        onOpenChange={setConcertModalOpen}
        tripId={tripId}
      />

      <CruiseModal
        open={cruiseModalOpen}
        onOpenChange={setCruiseModalOpen}
        tripId={tripId}
      />

      <DirectionsModal
        open={directionsModalOpen}
        onOpenChange={setDirectionsModalOpen}
        tripId={tripId}
      />

      <FerryModal
        open={ferryModalOpen}
        onOpenChange={setFerryModalOpen}
        tripId={tripId}
      />

      <NoteModal
        open={noteModalOpen}
        onOpenChange={setNoteModalOpen}
        tripId={tripId}
      />

      <MeetingModal
        open={meetingModalOpen}
        onOpenChange={setMeetingModalOpen}
        tripId={tripId}
      />

      <ParkingModal
        open={parkingModalOpen}
        onOpenChange={setParkingModalOpen}
        tripId={tripId}
      />

      <RailModal
        open={railModalOpen}
        onOpenChange={setRailModalOpen}
        tripId={tripId}
      />

      <RestaurantModal
        open={restaurantModalOpen}
        onOpenChange={setRestaurantModalOpen}
        tripId={tripId}
      />

      <TheaterModal
        open={theaterModalOpen}
        onOpenChange={setTheaterModalOpen}
        tripId={tripId}
      />

      <TourModal
        open={tourModalOpen}
        onOpenChange={setTourModalOpen}
        tripId={tripId}
      />

      <TransportationModal
        open={transportationModalOpen}
        onOpenChange={setTransportationModalOpen}
        tripId={tripId}
      />

      <ActivityModal
        open={activityModalOpen}
        onOpenChange={setActivityModalOpen}
        tripId={tripId}
      />

      <LodgingModal
        open={lodgingModalOpen}
        onOpenChange={setLodgingModalOpen}
        tripId={tripId}
      />
    </Dialog>
  );
}
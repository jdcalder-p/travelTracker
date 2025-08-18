
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { ArrowLeft, MapPin, Calendar, FileText, Edit, Trash2, ExternalLink, Globe, Plus } from "lucide-react";
import { useState } from "react";
import { TripModal } from "@/components/TripModal";
import { AddPlanModal } from "@/components/AddPlanModal";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { formatDateWithPrecision } from "@/lib/dateUtils";
import type { Trip } from "@shared/schema";

const statusColors = {
  Past: "bg-green-500",
  Upcoming: "bg-blue-500",
  Planned: "bg-purple-500",
  Lived: "bg-orange-500",
};

// Beautiful travel images for different destinations
const getImageForDestination = (city: string, country: string, customImageUrl?: string | null): string => {
  // Use custom image if provided
  if (customImageUrl) {
    return customImageUrl;
  }

  const destination = `${city}, ${country}`.toLowerCase();

  if (destination.includes("paris") || destination.includes("france")) {
    return "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("tokyo") || destination.includes("japan")) {
    return "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("santorini") || destination.includes("greece")) {
    return "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("new york") || destination.includes("nyc")) {
    return "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("sydney") || destination.includes("australia")) {
    return "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("cusco") || destination.includes("peru") || destination.includes("machu picchu")) {
    return "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("rome") || destination.includes("italy")) {
    return "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("london") || destination.includes("united kingdom")) {
    return "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("barcelona") || destination.includes("spain")) {
    return "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else if (destination.includes("bali") || destination.includes("indonesia")) {
    return "https://images.unsplash.com/photo-1537953773345-15d3d0d0d0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else {
    // Default beautiful travel image
    return "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  }
};

export default function TripDetails() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addPlanModalOpen, setAddPlanModalOpen] = useState(false);

  const { data: trip, isLoading, error } = useQuery<Trip>({
    queryKey: ["/api/trips", id],
    queryFn: async () => {
      const response = await apiRequest("GET", `/api/trips/${id}`);
      return response;
    },
    retry: false,
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("DELETE", `/api/trips/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
      toast({
        title: "Success",
        description: "Trip deleted successfully!",
      });
      setLocation("/");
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
        description: "Failed to delete trip. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEdit = () => {
    setModalOpen(true);
  };

  const handleDelete = () => {
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    deleteMutation.mutate();
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-600">Loading trip details...</p>
        </div>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="h-12 w-12 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-600 mb-2">Trip not found</h3>
          <p className="text-slate-500 mb-6">The trip you're looking for doesn't exist or has been deleted.</p>
          <Button onClick={() => setLocation("/")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Trips
          </Button>
        </div>
      </div>
    );
  }

  const backgroundImage = getImageForDestination(trip.city, trip.country, trip.imageUrl);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation("/")}
                className="flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Trips
              </Button>
              <div className="flex items-center space-x-2">
                <Globe className="h-6 w-6 text-primary" />
                <span className="text-lg font-semibold text-slate-800">TravelTracker</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div
        className="h-80 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <Badge
            className={`${statusColors[trip.status as keyof typeof statusColors]} text-white text-sm px-3 py-1 mb-2`}
          >
            {trip.status}
          </Badge>
          <h1 className="text-4xl font-bold text-white mb-2">{trip.title}</h1>
          <div className="flex items-center text-white/90">
            <MapPin className="h-5 w-5 mr-2" />
            <span className="text-lg">
              {trip.city}{trip.state ? `, ${trip.state}` : ""}, {trip.country}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action Buttons */}
        <div className="flex justify-end gap-2 mb-6">
          <Button
            onClick={() => setAddPlanModalOpen(true)}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add to Trip
          </Button>
          <Button
            variant="outline"
            onClick={handleEdit}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button
            variant="outline"
            onClick={handleDelete}
            className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>

        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Dates */}
          {(trip.startDate || trip.endDate) && (
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-slate-600" />
                  <h3 className="font-semibold text-slate-800">Dates</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {trip.startDate && (
                    <div>
                      <p className="text-sm font-medium text-slate-500 mb-1">Start Date</p>
                      <p className="text-base">{formatDateWithPrecision(trip.startDate, trip.startDatePrecision)}</p>
                    </div>
                  )}
                  {trip.endDate && (
                    <div>
                      <p className="text-sm font-medium text-slate-500 mb-1">End Date</p>
                      <p className="text-base">{formatDateWithPrecision(trip.endDate, trip.endDatePrecision)}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Location Details */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-slate-600" />
                <h3 className="font-semibold text-slate-800">Location</h3>
              </div>
              <div className="space-y-3">
                {trip.address && (
                  <p className="text-sm">
                    <span className="font-medium">Address:</span> {trip.address}
                  </p>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">City</p>
                    <p className="text-base">{trip.city}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">Country</p>
                    <p className="text-base">{trip.country}</p>
                  </div>
                </div>
                {trip.state && (
                  <p className="text-sm">
                    <span className="font-medium">State:</span> {trip.state}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notes */}
        {trip.notes && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-slate-600" />
                <h3 className="font-semibold text-slate-800">Notes</h3>
              </div>
              <p className="text-base text-slate-700 whitespace-pre-wrap">{trip.notes}</p>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Trip Modal */}
      <TripModal
        open={modalOpen}
        onOpenChange={handleModalClose}
        trip={trip}
      />

      {/* Add Plan Modal */}
      <AddPlanModal
        open={addPlanModalOpen}
        onOpenChange={setAddPlanModalOpen}
        tripId={trip.id}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Trip</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{trip.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              disabled={deleteMutation.isPending}
              className="bg-red-600 hover:bg-red-700"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

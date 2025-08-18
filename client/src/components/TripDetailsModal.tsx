import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, FileText, Edit, Trash2, Plus, ExternalLink, X } from "lucide-react";
import { formatDateWithPrecision } from "@/lib/dateUtils";
import { ItineraryItemModal } from "./ItineraryItemModal";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Trip, ItineraryItem } from "@shared/schema";
const statusColors = {
  Past: "bg-green-500",
  Upcoming: "bg-blue-500",
  Planned: "bg-purple-500",
  Lived: "bg-orange-500",
};

const statusBadgeColors = {
  Past: "bg-green-100 text-green-800 border-green-200",
  Upcoming: "bg-blue-100 text-blue-800 border-blue-200",
  Planned: "bg-purple-100 text-purple-800 border-purple-200",
  Lived: "bg-orange-100 text-orange-800 border-orange-200",
};

// Beautiful travel images for different destinations
const getImageForDestination = (city: string, country: string, imageUrl?: string | null): string => {
  if (imageUrl) {
    return imageUrl;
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
    return "https://images.unsplash.com/photo-1537953773345-d1d2ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else {
    return "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  }
};

interface TripDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trip: Trip | null;
  onEdit: (trip: Trip) => void;
  onDelete: (trip: Trip) => void;
}

export function TripDetailsModal({ trip, open, onOpenChange, onEdit, onDelete }: TripDetailsModalProps) {
  // ALL hooks must be called before any early returns or conditional logic
  const [showItineraryModal, setShowItineraryModal] = useState(false);
  const [editingItineraryItem, setEditingItineraryItem] = useState<ItineraryItem | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateTripMutation = useMutation({
    mutationFn: async (updatedTrip: Partial<Trip>) => {
      if (!trip) return;
      const response = await apiRequest("PUT", `/api/trips/${trip.id}`, updatedTrip);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
      toast({
        title: "Success",
        description: "Trip updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update trip. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Early return after all hooks are called
  if (!trip) return null;

  const backgroundImage = getImageForDestination(trip.city, trip.country, trip.imageUrl);
    

  const openItineraryModal = (editingItem?: ItineraryItem) => {
    setEditingItineraryItem(editingItem || null);
    setShowItineraryModal(true);
  };

  const handleItinerarySave = (item: ItineraryItem) => {
    const currentItinerary = (trip.itinerary as ItineraryItem[]) || [];
    
    let updatedItinerary: ItineraryItem[];
    
    if (editingItineraryItem) {
      // Update existing item
      updatedItinerary = currentItinerary.map(existingItem => 
        existingItem.id === item.id ? item : existingItem
      );
    } else {
      // Add new item
      updatedItinerary = [...currentItinerary, item];
    }

    updateTripMutation.mutate({
      ...trip,
      itinerary: updatedItinerary
    });

    setShowItineraryModal(false);
    setEditingItineraryItem(null);
  };

  const handleItineraryModalClose = () => {
    setShowItineraryModal(false);
    setEditingItineraryItem(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>{trip.title}</DialogTitle>
          <DialogDescription>Trip details for {trip.title}</DialogDescription>
        </DialogHeader>
        {/* Hero Image */}
        <div
          className="h-64 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Close Button */}
          <DialogClose asChild>
            <Button
              variant="secondary"
              size="sm"
              className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30 h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
          
          <div className="absolute bottom-6 left-6">
            <Badge
              className={`${statusColors[trip.status as keyof typeof statusColors]} text-white text-sm px-3 py-1 mb-2`}
            >
              {trip.status}
            </Badge>
            <h1 className="text-3xl font-bold text-white mb-2">{trip.title}</h1>
            <div className="flex items-center text-white/90">
              <MapPin className="h-4 w-4 mr-2" />
              <span>
                {trip.city}{trip.state ? `, ${trip.state}` : ""}, {trip.country}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Action Buttons */}
          <div className="flex justify-end gap-2 mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(trip)}
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(trip)}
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
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-5 w-5 text-slate-600" />
                    <h3 className="font-semibold text-slate-800">Dates</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {trip.startDate && (
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">Start Date</p>
                        <p className="text-sm">{formatDateWithPrecision(trip.startDate, trip.startDatePrecision)}</p>
                      </div>
                    )}
                    {trip.endDate && (
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1">End Date</p>
                        <p className="text-sm">{formatDateWithPrecision(trip.endDate, trip.endDatePrecision)}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Location Details */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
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
                      <p className="text-xs font-medium text-slate-500 mb-1">City</p>
                      <p className="text-sm">{trip.city}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1">Country</p>
                      <p className="text-sm">{trip.country}</p>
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
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="h-5 w-5 text-slate-600" />
                  <h3 className="font-semibold text-slate-800">Notes</h3>
                </div>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{trip.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Itinerary */}
          {trip.status !== "Lived" && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <ExternalLink className="h-5 w-5 text-slate-600" />
                    <h3 className="font-semibold text-slate-800">Itinerary</h3>
                    {trip.itinerary && trip.itinerary.length > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {trip.itinerary.length} {trip.itinerary.length === 1 ? 'item' : 'items'}
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openItineraryModal()}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Item
                  </Button>
                </div>

                {trip.itinerary && trip.itinerary.length > 0 ? (
                  <div className="space-y-3">
                    {trip.itinerary.map((item: any, index: number) => (
                      <div
                        key={item.id || index}
                        className="flex items-start gap-3 p-3 border rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-medium text-primary">{index + 1}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-slate-800 mb-1">{item.title}</h4>
                          {item.description && (
                            <p className="text-sm text-slate-600 mb-1">{item.description}</p>
                          )}
                          {item.location && (
                            <p className="text-xs text-slate-500">📍 {item.location}</p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openItineraryModal(item)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-500">
                    <ExternalLink className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No itinerary items yet</p>
                    <p className="text-xs">Add your first item to get started</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>

      {/* Itinerary Item Modal */}
      <ItineraryItemModal
        open={showItineraryModal}
        onOpenChange={handleItineraryModalClose}
        onSave={handleItinerarySave}
        item={editingItineraryItem}
        defaultCountry={trip.country}
        defaultCountryCode={trip.countryCode || 'US'}
      />
    </Dialog>
  );
}
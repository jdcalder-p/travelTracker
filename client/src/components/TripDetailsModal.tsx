
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, FileText, Edit, Trash2, Plus, ExternalLink } from "lucide-react";
import type { Trip } from "@shared/schema";

// Helper function to format dates based on precision
function formatDateWithPrecision(dateStr: string | null, precision: string | null): string {
  if (!dateStr) return "";
  
  try {
    let date: Date;
    
    if (precision === "year") {
      // For year only, use January 1st of that year
      date = new Date(`${dateStr}-01-01`);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    } else if (precision === "month-year") {
      // Handle various month-year formats
      if (dateStr.includes("/")) {
        // Format like "01/2024"
        const [month, year] = dateStr.split("/");
        date = new Date(parseInt(year), parseInt(month) - 1, 1);
      } else {
        // Format like "January 2024"
        date = new Date(dateStr);
      }
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
    } else {
      // Full date
      date = new Date(dateStr);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric' 
        });
      }
    }
  } catch (error) {
    // Fallback for any parsing issues
  }
  
  return dateStr; // Fallback to original string
}

// Helper function to format dates based on precision
function formatDateWithPrecision(dateStr: string | null, precision: string | null): string {
  if (!dateStr) return "";
  
  switch (precision) {
    case "year":
      return dateStr;
    case "month-year":
      return dateStr;
    case "full":
    default:
      const date = new Date(dateStr);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString(undefined, { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        });
      }
      return dateStr;
  }
}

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
const getImageForDestination = (city: string, country: string): string => {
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
    return "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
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

export function TripDetailsModal({ open, onOpenChange, trip, onEdit, onDelete }: TripDetailsModalProps) {
  if (!trip) return null;

  const backgroundImage = getImageForDestination(trip.city, trip.country);

  const openItineraryModal = (editingItem?: any) => {
    const params = new URLSearchParams({
      mode: 'itinerary',
      tripId: trip.id,
      tripCountry: trip.country,
      tripCountryCode: trip.countryCode || 'US',
      ...(editingItem && { editingItemId: editingItem.id })
    });
    
    const url = `${window.location.origin}/?${params.toString()}`;
    const features = 'width=800,height=700,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no';
    window.open(url, 'itineraryModal', features);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        {/* Hero Image */}
        <div 
          className="h-64 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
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
          
          {/* Action Buttons */}
          <div className="absolute top-6 right-6 flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onEdit(trip)}
              className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onDelete(trip)}
              className="bg-red-500/20 backdrop-blur-sm text-white border-red-300/30 hover:bg-red-500/30"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        <div className="p-6">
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
                  <div className="space-y-1">
                    {trip.startDate && (
                      <p className="text-sm">
                        <span className="font-medium">Start:</span> {formatDateWithPrecision(trip.startDate, trip.startDatePrecision)}
                      </p>
                    )}
                    {trip.endDate && (
                      <p className="text-sm">
                        <span className="font-medium">End:</span> {formatDateWithPrecision(trip.endDate, trip.endDatePrecision)}
                      </p>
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
                <div className="space-y-1">
                  {trip.address && (
                    <p className="text-sm">
                      <span className="font-medium">Address:</span> {trip.address}
                    </p>
                  )}
                  <p className="text-sm">
                    <span className="font-medium">City:</span> {trip.city}
                  </p>
                  {trip.state && (
                    <p className="text-sm">
                      <span className="font-medium">State:</span> {trip.state}
                    </p>
                  )}
                  <p className="text-sm">
                    <span className="font-medium">Country:</span> {trip.country}
                  </p>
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
    </Dialog>
  );
}

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, MoreVertical, Edit, Trash2, ExternalLink, Calendar, FileText, MapIcon, Plus } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useRef } from "react";
import type { Trip } from "@shared/schema";
import { ItineraryItemModal } from "./itinerary-item-modal"; // Assuming this path
import { useUpdateTrip } from "@/api/trips"; // Assuming this path for mutation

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

// Helper function to format dates in MM/YY format for mobile
function formatDateMobile(dateStr: string | null, precision: string | null): string {
  if (!dateStr) return "";

  try {
    let date: Date;

    if (precision === "year") {
      // For year only, use January 1st of that year
      date = new Date(`${dateStr}-01-01`);
    } else if (precision === "month-year") {
      // Handle various month-year formats
      if (dateStr.includes("/")) {
        // Format like "01/2024"
        date = new Date(dateStr);
      } else {
        // Format like "January 2024"
        date = new Date(dateStr);
      }
    } else {
      // Full date
      date = new Date(dateStr);
    }

    if (!isNaN(date.getTime())) {
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = String(date.getFullYear()).slice(-2);
      return `${month}/${year}`;
    }
  } catch (error) {
    // Fallback for any parsing issues
  }

  return dateStr;
}

// Helper function to get country abbreviation
function getCountryAbbreviation(country: string): string {
  const countryMap: { [key: string]: string } = {
    "United States": "US",
    "United Kingdom": "UK", 
    "Canada": "CA",
    "Australia": "AU",
    "Germany": "DE",
    "France": "FR",
    "Italy": "IT",
    "Spain": "ES",
    "Japan": "JP",
    "China": "CN",
    "India": "IN",
    "Brazil": "BR",
    "Mexico": "MX",
    "Argentina": "AR",
    "Netherlands": "NL",
    "Belgium": "BE",
    "Switzerland": "CH",
    "Austria": "AT",
    "Sweden": "SE",
    "Norway": "NO",
    "Denmark": "DK",
    "Finland": "FI",
    "Poland": "PL",
    "Czech Republic": "CZ",
    "Hungary": "HU",
    "Portugal": "PT",
    "Greece": "GR",
    "Turkey": "TR",
    "Russia": "RU",
    "South Korea": "KR",
    "Thailand": "TH",
    "Vietnam": "VN",
    "Singapore": "SG",
    "Malaysia": "MY",
    "Indonesia": "ID",
    "Philippines": "PH",
    "New Zealand": "NZ",
    "South Africa": "ZA",
    "Egypt": "EG",
    "Morocco": "MA",
    "Kenya": "KE",
    "Nigeria": "NG",
    "Israel": "IL",
    "United Arab Emirates": "AE",
    "Saudi Arabia": "SA",
    "Chile": "CL",
    "Peru": "PE",
    "Colombia": "CO",
    "Ecuador": "EC",
    "Uruguay": "UY",
    "Paraguay": "PY",
    "Bolivia": "BO",
    "Venezuela": "VE"
  };

  return countryMap[country] || country;
}

interface TripCardProps {
  trip: Trip;
  onEdit: (trip: Trip) => void;
  onDelete: (trip: Trip) => void;
  onViewDetails: (trip: Trip) => void;
  viewMode?: "card" | "list";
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
    return "https://images.unsplash.com/photo-1537953773345-d1d2d0d0d0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  } else {
    // Default beautiful travel image
    return "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  }
};

export function TripCard({ trip, onEdit, onDelete, onViewDetails, viewMode = "card" }: TripCardProps) {
  const backgroundImage = getImageForDestination(trip.city, trip.country, trip.imageUrl);
  const isMobile = useIsMobile();
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isActionVisible, setIsActionVisible] = useState<'edit' | 'delete' | null>(null);
  const startX = useRef(0);
  const isDragging = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const [showItineraryModal, setShowItineraryModal] = useState(false);
  const [editingItineraryItem, setEditingItineraryItem] = useState<any | null>(null); // 'any' for simplicity, replace with actual ItineraryItem type if available
  const updateTripMutation = useUpdateTrip();

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMobile) return;
    startX.current = e.touches[0].clientX;
    isDragging.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMobile || !isDragging.current) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX.current;

    // Limit swipe distance
    const maxSwipe = 100;
    const clampedDiff = Math.max(-maxSwipe, Math.min(maxSwipe, diff));
    setSwipeOffset(clampedDiff);

    // Show action hints
    if (clampedDiff > 30) {
      setIsActionVisible('edit');
    } else if (clampedDiff < -30) {
      setIsActionVisible('delete');
    } else {
      setIsActionVisible(null);
    }
  };

  const handleTouchEnd = () => {
    if (!isMobile || !isDragging.current) return;
    isDragging.current = false;

    // Trigger action if swiped far enough
    if (swipeOffset > 60) {
      onEdit(trip);
    } else if (swipeOffset < -60) {
      onDelete(trip);
    }

    // Reset
    setSwipeOffset(0);
    setIsActionVisible(null);
  };

  const openItineraryModal = (editingItem?: any) => {
    setEditingItineraryItem(editingItem || null);
    setShowItineraryModal(true);
  };

  const handleItinerarySave = (item: ItineraryItem) => {
    const updatedItinerary = editingItineraryItem 
      ? trip.itinerary?.map((existingItem: ItineraryItem) => 
          existingItem.id === item.id ? item : existingItem
        ) || []
      : [...(trip.itinerary || []), item];

    updateTripMutation.mutate({
      ...trip,
      itinerary: updatedItinerary
    });

    // Only close modal after successful save
    setShowItineraryModal(false);
    setEditingItineraryItem(null);
  };

  const handleItineraryModalClose = (open: boolean) => {
    // Only close if explicitly set to false (user clicked cancel or X)
    if (!open) {
      setShowItineraryModal(false);
      setEditingItineraryItem(null);
    }
  };

  if (viewMode === "list") {
    return (
      <div className="relative overflow-hidden">
        {/* Swipe action backgrounds */}
        {isMobile && (
          <>
            {/* Edit action background (right swipe) */}
            <div 
              className={`absolute inset-y-0 left-0 bg-blue-500 flex items-center justify-start pl-4 transition-opacity duration-200 ${
                isActionVisible === 'edit' ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ width: Math.max(0, swipeOffset) }}
            >
              <Edit className="h-5 w-5 text-white" />
            </div>

            {/* Delete action background (left swipe) */}
            <div 
              className={`absolute inset-y-0 right-0 bg-red-500 flex items-center justify-end pr-4 transition-opacity duration-200 ${
                isActionVisible === 'delete' ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ width: Math.max(0, -swipeOffset) }}
            >
              <Trash2 className="h-5 w-5 text-white" />
            </div>
          </>
        )}

        <Card 
          ref={cardRef}
          className="overflow-hidden hover:shadow-md transition-shadow relative"
          style={{ 
            transform: isMobile ? `translateX(${swipeOffset}px)` : 'none',
            transition: isDragging.current ? 'none' : 'transform 0.2s ease-out'
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <CardContent className="p-4 cursor-pointer" onClick={() => onViewDetails(trip)}>
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                {/* First line: Date, title, and status circle */}
                <div className="flex items-center gap-2 mb-1">
                  {(trip.startDate || trip.endDate) && (
                    <span className="text-slate-600 text-sm font-medium shrink-0">
                      {trip.startDate && trip.endDate 
                        ? `${formatDateMobile(trip.startDate, trip.startDatePrecision)} - ${formatDateMobile(trip.endDate, trip.endDatePrecision)}`
                        : formatDateMobile(trip.startDate, trip.startDatePrecision) || formatDateMobile(trip.endDate, trip.endDatePrecision)}
                    </span>
                  )}
                  <h3 className="font-semibold text-base text-slate-800 truncate flex-1">
                    {trip.title}
                  </h3>
                  <div 
                    className={`w-3 h-3 rounded-full shrink-0 ${statusColors[trip.status as keyof typeof statusColors]}`}
                    title={trip.status}
                  />
                </div>

                {/* Second line: Address, state, and country */}
                <div className="flex items-center gap-1 text-sm text-slate-600">
                  {trip.address && (
                    <>
                      <span className="truncate">{trip.address}</span>
                      <span className="text-slate-400">•</span>
                    </>
                  )}
                  <span className="truncate">
                    {trip.city}{trip.state ? `, ${trip.state}` : ""}, {getCountryAbbreviation(trip.country)}
                  </span>
                  {trip.status !== "Lived" && trip.itinerary && trip.itinerary.length > 0 && (
                    <>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500 text-xs shrink-0">
                        {trip.itinerary.length} items
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className={`flex items-center gap-2 shrink-0 ml-4 ${isMobile ? 'hidden' : ''}`} onClick={(e) => e.stopPropagation()}>
                {trip.status !== "Lived" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      openItineraryModal();
                    }}
                    className="text-xs hidden sm:flex"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add Item
                  </Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {trip.status !== "Lived" && (
                      <DropdownMenuItem onClick={() => openItineraryModal()} className="sm:hidden">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Itinerary Item
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => onEdit(trip)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onDelete(trip)}
                      className="text-red-600 focus:text-red-600"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>

        <ItineraryItemModal
          open={showItineraryModal}
          onOpenChange={handleItineraryModalClose}
          onSave={handleItinerarySave}
          item={editingItineraryItem}
          defaultCountry={trip.country}
          defaultCountryCode={trip.countryCode || "US"}
        />
      </div>
    );
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onViewDetails(trip)}>
      <div 
        className="h-48 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <Badge 
            className={`${statusColors[trip.status as keyof typeof statusColors]} text-white text-xs px-2 py-1`}
          >
            {trip.status}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg text-slate-800 mb-2 line-clamp-1">
          {trip.title}
        </h3>

        <div className="space-y-1 text-sm text-slate-600 mb-4">
          <div>
            <span className="truncate">
              {trip.city}{trip.state ? `, ${trip.state}` : ""}, {trip.country}
            </span>
          </div>
          {trip.address && (
            <div>
              <span className="text-slate-500 text-xs truncate">
                {trip.address}
              </span>
            </div>
          )}
          {(trip.startDate || trip.endDate) && (
            <div>
              <span className="text-slate-500 text-xs truncate">
                {trip.startDate && trip.endDate 
                  ? `${formatDateWithPrecision(trip.startDate, trip.startDatePrecision)} - ${formatDateWithPrecision(trip.endDate, trip.endDatePrecision)}`
                  : formatDateWithPrecision(trip.startDate, trip.startDatePrecision) || formatDateWithPrecision(trip.endDate, trip.endDatePrecision)}
              </span>
            </div>
          )}

          {/* Notes preview */}
          {trip.notes && (
            <div>
              <span className="text-slate-500 text-xs truncate">
                {trip.notes.length > 50 ? `${trip.notes.substring(0, 50)}...` : trip.notes}
              </span>
            </div>
          )}

          {/* Itinerary preview */}
          {trip.status !== "Lived" && trip.itinerary && trip.itinerary.length > 0 && (
            <div>
              <span className="text-slate-500 text-xs truncate">
                {trip.itinerary.length} itinerary {trip.itinerary.length === 1 ? 'item' : 'items'}
              </span>
            </div>
          )}
        </div>

        {trip.status !== "Lived" && (
          <div className="flex justify-center mb-3">
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                openItineraryModal();
              }}
              className="w-full"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Itinerary Item
            </Button>
          </div>
        )}

        <div className="flex justify-end items-center" onClick={(e) => e.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(trip)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDelete(trip)}
                className="text-red-600 focus:text-red-600"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
      
      <ItineraryItemModal
        open={showItineraryModal}
        onOpenChange={handleItineraryModalClose}
        onSave={handleItinerarySave}
        item={editingItineraryItem}
        defaultCountry={trip.country}
        defaultCountryCode={trip.countryCode || "US"}
      />
    </Card>
  );
}
import { useState } from "react";
import { Button } from "@/components/ui/button";

import { ItineraryItemComponent } from "./ItineraryItem";
import { ItineraryItemModal } from "./ItineraryItemModal";
import { Plus, MapPin } from "lucide-react";
import type { ItineraryItem } from "@shared/schema";

interface ItineraryManagerProps {
  itinerary: ItineraryItem[];
  onUpdateItinerary: (itinerary: ItineraryItem[]) => void;
  tripCountry?: string;
  tripCountryCode?: string;
}

export function ItineraryManager({ 
  itinerary, 
  onUpdateItinerary, 
  tripCountry = "United States", 
  tripCountryCode = "US" 
}: ItineraryManagerProps) {
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<ItineraryItem | null>(null);

  const handleSaveItem = (item: ItineraryItem) => {
    if (editingItem) {
      // Update existing item
      const updatedItinerary = itinerary.map(existingItem => 
        existingItem.id === item.id ? item : existingItem
      );
      onUpdateItinerary(updatedItinerary);
    } else {
      // Add new item
      onUpdateItinerary([...itinerary, item]);
    }
    setEditingItem(null);
  };

  const handleEditItem = (item: ItineraryItem) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const handleDeleteItem = (itemId: string) => {
    const filteredItinerary = itinerary.filter(item => item.id !== itemId);
    onUpdateItinerary(filteredItinerary);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-4">
      {/* Existing Itinerary Items */}
      {itinerary.length > 0 && (
        <div>
          <h4 className="font-medium mb-3 flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            Itinerary ({itinerary.length} {itinerary.length === 1 ? 'item' : 'items'})
          </h4>
          {itinerary.map((item) => (
            <ItineraryItemComponent
              key={item.id}
              item={item}
              onUpdate={handleEditItem}
              onDelete={handleDeleteItem}
            />
          ))}
        </div>
      )}

      {/* Add New Item Button */}
      <Button
        variant="outline"
        onClick={handleAddNew}
        className="w-full"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Itinerary Item
      </Button>

      {/* Itinerary Item Modal */}
      <ItineraryItemModal
        open={showModal}
        onOpenChange={handleCloseModal}
        onSave={handleSaveItem}
        item={editingItem}
        defaultCountry={tripCountry}
        defaultCountryCode={tripCountryCode}
      />
    </div>
  );
}
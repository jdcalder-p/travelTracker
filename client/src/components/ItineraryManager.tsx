import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CountrySelect } from "./CountrySelect";
import { StateSelect } from "./StateSelect";
import { FlexibleDateInput, type DatePrecision } from "./FlexibleDateInput";
import { ItineraryItemComponent } from "./ItineraryItem";
import { Plus, MapPin } from "lucide-react";
import type { ItineraryItem } from "@shared/schema";

interface ItineraryManagerProps {
  itinerary: ItineraryItem[];
  onUpdateItinerary: (itinerary: ItineraryItem[]) => void;
}

export function ItineraryManager({ itinerary, onUpdateItinerary }: ItineraryManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState<Partial<ItineraryItem>>({
    title: "",
    city: "",
    country: "",
    countryCode: "",
    state: "",
    address: "",
    startDate: "",
    endDate: "",
    startDatePrecision: "full",
    endDatePrecision: "full",
    notes: "",
  });

  const generateId = () => {
    return Math.random().toString(36).substr(2, 9);
  };

  const handleAddItem = () => {
    if (!newItem.title?.trim() || !newItem.city?.trim() || !newItem.country?.trim()) {
      return;
    }

    const itemToAdd: ItineraryItem = {
      id: generateId(),
      title: newItem.title.trim(),
      city: newItem.city.trim(),
      country: newItem.country.trim(),
      countryCode: newItem.countryCode || "",
      state: newItem.state?.trim() || "",
      address: newItem.address?.trim() || "",
      startDate: newItem.startDate?.trim() || "",
      endDate: newItem.endDate?.trim() || "",
      startDatePrecision: newItem.startDatePrecision || "full",
      endDatePrecision: newItem.endDatePrecision || "full",
      notes: newItem.notes?.trim() || "",
    };

    onUpdateItinerary([...itinerary, itemToAdd]);
    
    // Reset form
    setNewItem({
      title: "",
      city: "",
      country: "",
      countryCode: "",
      state: "",
      address: "",
      startDate: "",
      endDate: "",
      startDatePrecision: "full",
      endDatePrecision: "full",
      notes: "",
    });
    setShowAddForm(false);
  };

  const handleUpdateItem = (updatedItem: ItineraryItem) => {
    const updatedItinerary = itinerary.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    );
    onUpdateItinerary(updatedItinerary);
  };

  const handleDeleteItem = (itemId: string) => {
    const filteredItinerary = itinerary.filter(item => item.id !== itemId);
    onUpdateItinerary(filteredItinerary);
  };

  const handleCountryChange = (countryName: string, code: string) => {
    setNewItem(prev => ({
      ...prev,
      country: countryName,
      countryCode: code,
      state: code !== "US" ? "" : prev.state // Clear state if not US
    }));
  };

  const handleStateChange = (stateValue: string) => {
    setNewItem(prev => ({ ...prev, state: stateValue }));
  };

  const handleStartDateChange = (dateValue: string, precision: DatePrecision) => {
    setNewItem(prev => ({
      ...prev,
      startDate: dateValue,
      startDatePrecision: precision
    }));
  };

  const handleEndDateChange = (dateValue: string, precision: DatePrecision) => {
    setNewItem(prev => ({
      ...prev,
      endDate: dateValue,
      endDatePrecision: precision
    }));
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
              onUpdate={handleUpdateItem}
              onDelete={handleDeleteItem}
            />
          ))}
        </div>
      )}

      {/* Add New Item Form */}
      {showAddForm ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add Itinerary Item</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="new-title">Title <span className="text-red-500">*</span></Label>
              <Input
                id="new-title"
                value={newItem.title || ""}
                onChange={(e) => setNewItem(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Visit the Colosseum"
              />
            </div>

            <div>
              <Label htmlFor="new-country">Country <span className="text-red-500">*</span></Label>
              <CountrySelect
                value={newItem.country || ""}
                onValueChange={handleCountryChange}
                placeholder="Select a country..."
              />
            </div>

            {newItem.countryCode === "US" && (
              <div>
                <Label htmlFor="new-state">State</Label>
                <StateSelect
                  value={newItem.state || ""}
                  onValueChange={handleStateChange}
                  placeholder="Select a state..."
                />
              </div>
            )}

            <div>
              <Label htmlFor="new-city">City <span className="text-red-500">*</span></Label>
              <Input
                id="new-city"
                value={newItem.city || ""}
                onChange={(e) => setNewItem(prev => ({ ...prev, city: e.target.value }))}
                placeholder="e.g., Rome"
              />
            </div>

            <div>
              <Label htmlFor="new-address">Address <span className="text-slate-400">(Optional)</span></Label>
              <Input
                id="new-address"
                value={newItem.address || ""}
                onChange={(e) => setNewItem(prev => ({ ...prev, address: e.target.value }))}
                placeholder="e.g., Piazza del Colosseo, 1"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FlexibleDateInput
                label="Start Date"
                value={newItem.startDate || ""}
                onChange={handleStartDateChange}
                placeholder="e.g., January 2024, Jan 15 2024, or 2024"
              />
              <FlexibleDateInput
                label="End Date"
                value={newItem.endDate || ""}
                onChange={handleEndDateChange}
                placeholder="e.g., January 2024, Jan 15 2024, or 2024"
              />
            </div>

            <div>
              <Label htmlFor="new-notes">Notes <span className="text-slate-400">(Optional)</span></Label>
              <Textarea
                id="new-notes"
                value={newItem.notes || ""}
                onChange={(e) => setNewItem(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Add any notes about this itinerary item..."
                rows={3}
              />
            </div>

            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddItem}
                disabled={!newItem.title?.trim() || !newItem.city?.trim() || !newItem.country?.trim()}
              >
                Add Item
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Button
          variant="outline"
          onClick={() => setShowAddForm(true)}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Itinerary Item
        </Button>
      )}
    </div>
  );
}
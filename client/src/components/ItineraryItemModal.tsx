import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CountrySelect } from "./CountrySelect";
import { StateSelect } from "./StateSelect";
import { FlexibleDateInput, type DatePrecision } from "./FlexibleDateInput";
import type { ItineraryItem } from "@shared/schema";

interface ItineraryItemModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (item: ItineraryItem) => void;
  item?: ItineraryItem | null;
  defaultCountry?: string;
  defaultCountryCode?: string;
}

export function ItineraryItemModal({ 
  open, 
  onOpenChange, 
  onSave, 
  item, 
  defaultCountry = "United States", 
  defaultCountryCode = "US" 
}: ItineraryItemModalProps) {
  const [formData, setFormData] = useState<Partial<ItineraryItem>>({
    title: "",
    type: "activity",
    city: "",
    country: defaultCountry,
    countryCode: defaultCountryCode,
    state: "",
    address: "",
    startDate: "",
    endDate: "",
    startDatePrecision: "full",
    endDatePrecision: "full",
    notes: "",
  });

  // Update form data when modal opens or item changes
  useEffect(() => {
    if (open) {
      if (item) {
        // Editing existing item
        setFormData({ ...item });
      } else {
        // Adding new item
        setFormData({
          title: "",
          type: "activity",
          city: "",
          country: defaultCountry,
          countryCode: defaultCountryCode,
          state: "",
          address: "",
          startDate: "",
          endDate: "",
          startDatePrecision: "full",
          endDatePrecision: "full",
          notes: "",
        });
      }
    }
  }, [open, item, defaultCountry, defaultCountryCode]);

  const generateId = () => {
    return Math.random().toString(36).substr(2, 9);
  };

  const handleSave = () => {
    if (!formData.title?.trim() || !formData.city?.trim() || !formData.country?.trim()) {
      return;
    }

    const itemToSave: ItineraryItem = {
      id: formData.id || generateId(),
      title: formData.title.trim(),
      type: formData.type || "activity",
      city: formData.city.trim(),
      country: formData.country.trim(),
      countryCode: formData.countryCode || "",
      state: formData.state?.trim() || "",
      address: formData.address?.trim() || "",
      startDate: formData.startDate?.trim() || "",
      endDate: formData.endDate?.trim() || "",
      startDatePrecision: formData.startDatePrecision || "full",
      endDatePrecision: formData.endDatePrecision || "full",
      notes: formData.notes?.trim() || "",
    };

    onSave(itemToSave);
    // Modal will be closed by parent component after successful save
  };

  const handleCountryChange = (countryName: string, code: string) => {
    setFormData(prev => ({
      ...prev,
      country: countryName,
      countryCode: code,
      state: code !== "US" ? "" : prev.state // Clear state if not US
    }));
  };

  const handleStateChange = (stateValue: string) => {
    setFormData(prev => ({ ...prev, state: stateValue }));
  };

  const handleStartDateChange = (dateValue: string, precision: DatePrecision) => {
    setFormData(prev => ({
      ...prev,
      startDate: dateValue,
      startDatePrecision: precision
    }));
  };

  const handleEndDateChange = (dateValue: string, precision: DatePrecision) => {
    setFormData(prev => ({
      ...prev,
      endDate: dateValue,
      endDatePrecision: precision
    }));
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {item ? "Edit Itinerary Item" : "Add Itinerary Item"}
          </DialogTitle>
          <DialogDescription>
            {item ? "Update the details for this itinerary item." : "Add a new place to visit during your trip."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4">
            {/* Item Type */}
            <div>
              <Label htmlFor="item-type">
                Type <span className="text-red-500">*</span>
              </Label></div>
            <Select
              value={formData.type || "activity"}
              onValueChange={(value) => setFormData(prev => ({ ...prev, type: value as any }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select item type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hotel">🏨 Hotel</SelectItem>
                <SelectItem value="airline">✈️ Flight</SelectItem>
                <SelectItem value="train">🚆 Train</SelectItem>
                <SelectItem value="car">🚗 Car Rental</SelectItem>
                <SelectItem value="activity">🎯 Activity</SelectItem>
                <SelectItem value="restaurant">🍽️ Restaurant</SelectItem>
                <SelectItem value="other">📝 Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="item-title">
              Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="item-title"
              value={formData.title || ""}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Visit the Colosseum"
            />
          </div>

          {/* Start Date, End Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FlexibleDateInput
              label="Start Date"
              value={formData.startDate || ""}
              onChange={handleStartDateChange}
              placeholder="e.g., January 2024, Jan 15 2024, or 2024"
            />
            <FlexibleDateInput
              label="End Date"
              value={formData.endDate || ""}
              onChange={handleEndDateChange}
              placeholder="e.g., January 2024, Jan 15 2024, or 2024"
            />
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="item-address">
              Address <span className="text-slate-400">(Optional)</span>
            </Label>
            <Input
              id="item-address"
              value={formData.address || ""}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              placeholder="e.g., Piazza del Colosseo, 1"
            />
          </div>

          {/* City, State (if US), Country */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="item-city">
                City <span className="text-red-500">*</span>
              </Label>
              <Input
                id="item-city"
                value={formData.city || ""}
                onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                placeholder="e.g., Rome"
              />
            </div>
            {formData.countryCode === "US" ? (
              <div>
                <Label htmlFor="item-state">
                  State <span className="text-red-500">*</span>
                </Label>
                <StateSelect
                  value={formData.state || ""}
                  onValueChange={handleStateChange}
                  placeholder="Select a state..."
                />
              </div>
            ) : (
              <div></div>
            )}
            <div>
              <Label htmlFor="item-country">
                Country <span className="text-red-500">*</span>
              </Label>
              <CountrySelect
                value={formData.country || ""}
                onValueChange={handleCountryChange}
                placeholder="Select a country..."
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <Label htmlFor="item-notes">
              Notes <span className="text-slate-400">(Optional)</span>
            </Label>
            <Textarea
              id="item-notes"
              value={formData.notes || ""}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Add any notes about this itinerary item..."
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={!formData.title?.trim() || !formData.city?.trim() || !formData.country?.trim()}
            >
              {item ? "Update Item" : "Add Item"}
            </Button>
          </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
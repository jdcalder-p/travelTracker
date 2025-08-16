import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CountrySelect } from "./CountrySelect";
import { StateSelect } from "./StateSelect";
import { FlexibleDateInput, type DatePrecision } from "./FlexibleDateInput";
import { Edit, Trash2, Save, X, MapPin, Calendar, FileText } from "lucide-react";
import type { ItineraryItem } from "@shared/schema";

interface ItineraryItemProps {
  item: ItineraryItem;
  onUpdate: (item: ItineraryItem) => void;
  onDelete: (itemId: string) => void;
}

export function ItineraryItemComponent({ item, onUpdate, onDelete }: ItineraryItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState<ItineraryItem>(item);

  const handleSave = () => {
    onUpdate(editedItem);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedItem(item);
    setIsEditing(false);
  };

  const handleCountryChange = (countryName: string, code: string) => {
    setEditedItem(prev => ({
      ...prev,
      country: countryName,
      countryCode: code,
      state: code !== "US" ? "" : prev.state // Clear state if not US
    }));
  };

  const handleStateChange = (stateValue: string) => {
    setEditedItem(prev => ({ ...prev, state: stateValue }));
  };

  const handleStartDateChange = (dateValue: string, precision: DatePrecision) => {
    setEditedItem(prev => ({
      ...prev,
      startDate: dateValue,
      startDatePrecision: precision
    }));
  };

  const handleEndDateChange = (dateValue: string, precision: DatePrecision) => {
    setEditedItem(prev => ({
      ...prev,
      endDate: dateValue,
      endDatePrecision: precision
    }));
  };

  const formatDateWithPrecision = (dateStr: string | undefined, precision: string | undefined): string => {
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
            month: 'short', 
            day: 'numeric' 
          });
        }
        return dateStr;
    }
  };

  if (!isEditing) {
    return (
      <Card className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-lg">{item.title}</h4>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(item.id)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center text-sm text-slate-600">
            <MapPin className="h-4 w-4 mr-2 text-slate-400" />
            <span>
              {item.city}{item.state ? `, ${item.state}` : ""}, {item.country}
            </span>
          </div>
          
          {item.address && (
            <div className="flex items-center text-sm text-slate-500 ml-6">
              <span>{item.address}</span>
            </div>
          )}
          
          {(item.startDate || item.endDate) && (
            <div className="flex items-center text-sm text-slate-600">
              <Calendar className="h-4 w-4 mr-2 text-slate-400" />
              <span>
                {item.startDate && item.endDate 
                  ? `${formatDateWithPrecision(item.startDate, item.startDatePrecision)} - ${formatDateWithPrecision(item.endDate, item.endDatePrecision)}`
                  : formatDateWithPrecision(item.startDate, item.startDatePrecision) || formatDateWithPrecision(item.endDate, item.endDatePrecision)}
              </span>
            </div>
          )}
          
          {item.notes && (
            <div className="flex items-start text-sm text-slate-600">
              <FileText className="h-4 w-4 mr-2 text-slate-400 mt-0.5" />
              <span className="whitespace-pre-wrap">{item.notes}</span>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="title" className="text-lg font-semibold">Edit Itinerary Item</Label>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleCancel}>
              <X className="h-4 w-4" />
            </Button>
            <Button size="sm" onClick={handleSave}>
              <Save className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="title">Title <span className="text-red-500">*</span></Label>
          <Input
            id="title"
            value={editedItem.title}
            onChange={(e) => setEditedItem(prev => ({ ...prev, title: e.target.value }))}
            placeholder="e.g., Visit the Colosseum"
          />
        </div>

        <div>
          <Label htmlFor="country">Country <span className="text-red-500">*</span></Label>
          <CountrySelect
            value={editedItem.country}
            onValueChange={handleCountryChange}
            placeholder="Select a country..."
          />
        </div>

        {editedItem.countryCode === "US" && (
          <div>
            <Label htmlFor="state">State</Label>
            <StateSelect
              value={editedItem.state || ""}
              onValueChange={handleStateChange}
              placeholder="Select a state..."
            />
          </div>
        )}

        <div>
          <Label htmlFor="city">City <span className="text-red-500">*</span></Label>
          <Input
            id="city"
            value={editedItem.city}
            onChange={(e) => setEditedItem(prev => ({ ...prev, city: e.target.value }))}
            placeholder="e.g., Rome"
          />
        </div>

        <div>
          <Label htmlFor="address">Address <span className="text-slate-400">(Optional)</span></Label>
          <Input
            id="address"
            value={editedItem.address || ""}
            onChange={(e) => setEditedItem(prev => ({ ...prev, address: e.target.value }))}
            placeholder="e.g., Piazza del Colosseo, 1"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FlexibleDateInput
            label="Start Date"
            value={editedItem.startDate || ""}
            onChange={handleStartDateChange}
            placeholder="e.g., January 2024, Jan 15 2024, or 2024"
          />
          <FlexibleDateInput
            label="End Date"
            value={editedItem.endDate || ""}
            onChange={handleEndDateChange}
            placeholder="e.g., January 2024, Jan 15 2024, or 2024"
          />
        </div>

        <div>
          <Label htmlFor="notes">Notes <span className="text-slate-400">(Optional)</span></Label>
          <Textarea
            id="notes"
            value={editedItem.notes || ""}
            onChange={(e) => setEditedItem(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Add any notes about this itinerary item..."
            rows={3}
          />
        </div>
      </CardContent>
    </Card>
  );
}
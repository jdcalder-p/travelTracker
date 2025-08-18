
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Save, X, ArrowLeft } from "lucide-react";

interface FerryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

export function FerryModal({ open, onOpenChange, tripId }: FerryModalProps) {
  const [formData, setFormData] = useState({
    confirmation: "",
    carrierName: "",
    departureLocationName: "",
    departureDate: "",
    departureTime: "",
    departureTimezone: "automatic",
    departureAddress: "",
    arrivalLocationName: "",
    arrivalDate: "",
    arrivalTime: "",
    arrivalTimezone: "automatic",
    arrivalAddress: "",
    vehicleDescription: "",
    numberOfPassengers: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log("Saving ferry data:", formData);
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const timezones = [
    { value: "automatic", label: "Automatic Timezone" },
    { value: "EST", label: "Eastern Time (EST)" },
    { value: "CST", label: "Central Time (CST)" },
    { value: "MST", label: "Mountain Time (MST)" },
    { value: "PST", label: "Pacific Time (PST)" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center space-y-0 pb-4 border-b">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              className="p-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <DialogTitle className="text-xl font-semibold">Add Ferry</DialogTitle>
            <span className="text-sm text-gray-500 ml-2">Ferry 1</span>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Confirmation Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="confirmation">Confirmation</Label>
              <Input
                id="confirmation"
                value={formData.confirmation}
                onChange={(e) => handleInputChange("confirmation", e.target.value)}
                placeholder="Enter confirmation number"
              />
            </div>
          </div>

          {/* Carrier Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Carrier Information</h3>
            <div className="space-y-2">
              <Label htmlFor="carrierName">Carrier Name *</Label>
              <Input
                id="carrierName"
                value={formData.carrierName}
                onChange={(e) => handleInputChange("carrierName", e.target.value)}
                placeholder="Enter carrier name"
                required
              />
            </div>
          </div>

          {/* Departure Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Departure</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="departureLocationName">Location Name</Label>
                <Input
                  id="departureLocationName"
                  value={formData.departureLocationName}
                  onChange={(e) => handleInputChange("departureLocationName", e.target.value)}
                  placeholder="Enter departure location name"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="departureDate">Departure Date</Label>
                  <div className="relative">
                    <Input
                      id="departureDate"
                      type="date"
                      value={formData.departureDate}
                      onChange={(e) => handleInputChange("departureDate", e.target.value)}
                      placeholder="mm/dd/yyyy"
                    />
                    <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="departureTime">Departure Time</Label>
                  <div className="relative">
                    <Input
                      id="departureTime"
                      type="time"
                      value={formData.departureTime}
                      onChange={(e) => handleInputChange("departureTime", e.target.value)}
                      placeholder="hh:mm am/pm"
                    />
                    <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="departureTimezone">Timezone</Label>
                  <Select
                    value={formData.departureTimezone}
                    onValueChange={(value) => handleInputChange("departureTimezone", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timezones.map((tz) => (
                        <SelectItem key={tz.value} value={tz.value}>
                          {tz.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="departureAddress">Address</Label>
                <Input
                  id="departureAddress"
                  value={formData.departureAddress}
                  onChange={(e) => handleInputChange("departureAddress", e.target.value)}
                  placeholder="Enter departure address"
                />
              </div>
            </div>
          </div>

          {/* Arrival Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Arrival</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="arrivalLocationName">Location Name</Label>
                <Input
                  id="arrivalLocationName"
                  value={formData.arrivalLocationName}
                  onChange={(e) => handleInputChange("arrivalLocationName", e.target.value)}
                  placeholder="Enter arrival location name"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="arrivalDate">Arrival Date</Label>
                  <div className="relative">
                    <Input
                      id="arrivalDate"
                      type="date"
                      value={formData.arrivalDate}
                      onChange={(e) => handleInputChange("arrivalDate", e.target.value)}
                      placeholder="mm/dd/yyyy"
                    />
                    <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="arrivalTime">Arrival Time</Label>
                  <div className="relative">
                    <Input
                      id="arrivalTime"
                      type="time"
                      value={formData.arrivalTime}
                      onChange={(e) => handleInputChange("arrivalTime", e.target.value)}
                      placeholder="hh:mm am/pm"
                    />
                    <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="arrivalTimezone">Timezone</Label>
                  <Select
                    value={formData.arrivalTimezone}
                    onValueChange={(value) => handleInputChange("arrivalTimezone", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timezones.map((tz) => (
                        <SelectItem key={tz.value} value={tz.value}>
                          {tz.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="arrivalAddress">Address</Label>
                <Input
                  id="arrivalAddress"
                  value={formData.arrivalAddress}
                  onChange={(e) => handleInputChange("arrivalAddress", e.target.value)}
                  placeholder="Enter arrival address"
                />
              </div>
            </div>
          </div>

          {/* Vehicle Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Vehicle Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleDescription">Vehicle Description</Label>
                <Input
                  id="vehicleDescription"
                  value={formData.vehicleDescription}
                  onChange={(e) => handleInputChange("vehicleDescription", e.target.value)}
                  placeholder="Enter vehicle description"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="numberOfPassengers">Number of Passengers</Label>
                <Input
                  id="numberOfPassengers"
                  type="number"
                  value={formData.numberOfPassengers}
                  onChange={(e) => handleInputChange("numberOfPassengers", e.target.value)}
                  placeholder="Enter number of passengers"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between pt-4 border-t">
          <Button variant="outline" onClick={handleCancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

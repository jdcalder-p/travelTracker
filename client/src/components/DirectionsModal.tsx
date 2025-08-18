
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Save, X, ArrowLeft } from "lucide-react";

interface DirectionsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

export function DirectionsModal({ open, onOpenChange, tripId }: DirectionsModalProps) {
  const [formData, setFormData] = useState({
    routeName: "",
    directionsType: "driving",
    startingAddress: "",
    destinationAddress: "",
    date: "",
    time: "",
    timezone: "automatic",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log("Saving directions data:", formData);
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const directionsTypes = [
    { value: "walking", label: "Walking" },
    { value: "driving", label: "Driving" },
    { value: "transit", label: "Transit" },
    { value: "bicycling", label: "Bicycling" },
  ];

  const timezones = [
    { value: "automatic", label: "Automatic Timezone" },
    { value: "EST", label: "Eastern Time (EST)" },
    { value: "CST", label: "Central Time (CST)" },
    { value: "MST", label: "Mountain Time (MST)" },
    { value: "PST", label: "Pacific Time (PST)" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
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
            <DialogTitle className="text-xl font-semibold">Add Directions</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Route Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Route Details</h3>
            <div className="space-y-2">
              <Label htmlFor="routeName">Enter Route Name</Label>
              <Input
                id="routeName"
                value={formData.routeName}
                onChange={(e) => handleInputChange("routeName", e.target.value)}
                placeholder="Route name"
              />
            </div>
          </div>

          {/* Directions Type Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="directionsType">Directions Type</Label>
              <Select
                value={formData.directionsType}
                onValueChange={(value) => handleInputChange("directionsType", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {directionsTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Address Fields Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Address Fields</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="startingAddress">
                  Enter Starting Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="startingAddress"
                  value={formData.startingAddress}
                  onChange={(e) => handleInputChange("startingAddress", e.target.value)}
                  placeholder="Starting address"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destinationAddress">
                  Enter Destination Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="destinationAddress"
                  value={formData.destinationAddress}
                  onChange={(e) => handleInputChange("destinationAddress", e.target.value)}
                  placeholder="Destination address"
                  required
                />
              </div>
            </div>
          </div>

          {/* Date and Time Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Date and Time</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <div className="relative">
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    placeholder="mm/dd/yyyy"
                  />
                  <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <div className="relative">
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleInputChange("time", e.target.value)}
                    placeholder="hh:mm am/pm"
                  />
                  <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select
                  value={formData.timezone}
                  onValueChange={(value) => handleInputChange("timezone", value)}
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

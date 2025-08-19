
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Save, X, ArrowLeft } from "lucide-react";

interface ParkingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

export function ParkingModal({ open, onOpenChange, tripId }: ParkingModalProps) {
  const [formData, setFormData] = useState({
    parkingName: "",
    confirmation: "",
    dropoffDate: "",
    dropoffTime: "",
    dropoffTimezone: "automatic",
    pickupDate: "",
    pickupTime: "",
    pickupTimezone: "automatic",
    location: "",
    address: "",
    phone: "",
    website: "",
    email: "",
    supplierContact: "",
    locationHours: "",
    valetTicket: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log("Saving parking data:", formData);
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
            <DialogTitle className="text-xl font-semibold">Add Parking</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Parking Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Parking Details</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="parkingName">Enter Parking Name</Label>
                <Input
                  id="parkingName"
                  value={formData.parkingName}
                  onChange={(e) => handleInputChange("parkingName", e.target.value)}
                  placeholder="Enter parking name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmation">Enter Confirmation</Label>
                <Input
                  id="confirmation"
                  value={formData.confirmation}
                  onChange={(e) => handleInputChange("confirmation", e.target.value)}
                  placeholder="Enter confirmation number"
                />
              </div>
            </div>
          </div>

          {/* Drop-off and Pickup Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Drop-off and Pickup Information</h3>
            <div className="space-y-4">
              {/* Drop-off Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dropoffDate">Drop-off Date</Label>
                  <div className="relative">
                    <Input
                      id="dropoffDate"
                      type="date"
                      value={formData.dropoffDate}
                      onChange={(e) => handleInputChange("dropoffDate", e.target.value)}
                      placeholder="mm/dd/yyyy"
                    />
                    <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dropoffTime">Drop-off Time</Label>
                  <div className="relative">
                    <Input
                      id="dropoffTime"
                      type="time"
                      value={formData.dropoffTime}
                      onChange={(e) => handleInputChange("dropoffTime", e.target.value)}
                      placeholder="hh:mm am/pm"
                    />
                    <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dropoffTimezone">Timezone</Label>
                  <Select
                    value={formData.dropoffTimezone}
                    onValueChange={(value) => handleInputChange("dropoffTimezone", value)}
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

              {/* Pickup Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pickupDate">Pickup Date</Label>
                  <div className="relative">
                    <Input
                      id="pickupDate"
                      type="date"
                      value={formData.pickupDate}
                      onChange={(e) => handleInputChange("pickupDate", e.target.value)}
                      placeholder="mm/dd/yyyy"
                    />
                    <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pickupTime">Pickup Time</Label>
                  <div className="relative">
                    <Input
                      id="pickupTime"
                      type="time"
                      value={formData.pickupTime}
                      onChange={(e) => handleInputChange("pickupTime", e.target.value)}
                      placeholder="hh:mm am/pm"
                    />
                    <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pickupTimezone">Timezone</Label>
                  <Select
                    value={formData.pickupTimezone}
                    onValueChange={(value) => handleInputChange("pickupTimezone", value)}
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

          {/* Location Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Location Details</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location">Enter Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  placeholder="Enter location name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Enter Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Enter address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Enter Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Enter Website</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange("website", e.target.value)}
                  placeholder="https://example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Enter Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Enter email address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="supplierContact">Enter Supplier Contact</Label>
                <Input
                  id="supplierContact"
                  value={formData.supplierContact}
                  onChange={(e) => handleInputChange("supplierContact", e.target.value)}
                  placeholder="Enter supplier contact information"
                />
              </div>
            </div>
          </div>

          {/* Parking Info Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Parking Info</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="locationHours">Enter Location Hours</Label>
                <Input
                  id="locationHours"
                  value={formData.locationHours}
                  onChange={(e) => handleInputChange("locationHours", e.target.value)}
                  placeholder="Enter location hours"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="valetTicket">Enter Valet Ticket</Label>
                <Input
                  id="valetTicket"
                  value={formData.valetTicket}
                  onChange={(e) => handleInputChange("valetTicket", e.target.value)}
                  placeholder="Enter valet ticket information"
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

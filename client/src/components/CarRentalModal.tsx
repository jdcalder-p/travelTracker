
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Save, X } from "lucide-react";

interface CarRentalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

export function CarRentalModal({ open, onOpenChange, tripId }: CarRentalModalProps) {
  const [formData, setFormData] = useState({
    rentalAgency: "",
    pickupDate: "",
    pickupTime: "",
    pickupTimezone: "automatic",
    dropoffDate: "",
    dropoffTime: "",
    dropoffTimezone: "automatic",
    confirmation: "",
    website: "",
    email: "",
    pickupLocation: "",
    pickupAddress: "",
    pickupPhone: "",
    sameAsPickup: false,
    dropoffLocation: "",
    dropoffAddress: "",
    dropoffPhone: "",
    carType: "",
    mileageCharges: "",
    carDetails: "",
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSameAsPickupChange = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      sameAsPickup: checked,
      dropoffLocation: checked ? prev.pickupLocation : "",
      dropoffAddress: checked ? prev.pickupAddress : "",
      dropoffPhone: checked ? prev.pickupPhone : "",
    }));
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log("Saving car rental data:", formData);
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
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              className="p-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <DialogTitle>Car Rental</DialogTitle>
          </div>
          <Button onClick={handleSave} size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Rental Agency Section */}
          <div className="space-y-2">
            <Label htmlFor="rentalAgency">Rental Agency</Label>
            <Input
              id="rentalAgency"
              value={formData.rentalAgency}
              onChange={(e) => handleInputChange("rentalAgency", e.target.value)}
              placeholder="Enter rental agency name"
            />
          </div>

          {/* Pickup Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Pickup Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupDate">Pickup Date</Label>
                <Input
                  id="pickupDate"
                  type="date"
                  value={formData.pickupDate}
                  onChange={(e) => handleInputChange("pickupDate", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pickupTime">Pickup Time</Label>
                <Input
                  id="pickupTime"
                  type="time"
                  value={formData.pickupTime}
                  onChange={(e) => handleInputChange("pickupTime", e.target.value)}
                />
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

          {/* Drop-off Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Drop-off Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dropoffDate">Drop-off Date</Label>
                <Input
                  id="dropoffDate"
                  type="date"
                  value={formData.dropoffDate}
                  onChange={(e) => handleInputChange("dropoffDate", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dropoffTime">Drop-off Time</Label>
                <Input
                  id="dropoffTime"
                  type="time"
                  value={formData.dropoffTime}
                  onChange={(e) => handleInputChange("dropoffTime", e.target.value)}
                />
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
          </div>

          {/* Confirmation and Website */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="confirmation">Confirmation</Label>
              <Input
                id="confirmation"
                value={formData.confirmation}
                onChange={(e) => handleInputChange("confirmation", e.target.value)}
                placeholder="Confirmation number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
                placeholder="Website URL"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Email address"
            />
          </div>

          {/* Pickup Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Pickup Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pickupLocation">Pickup Location</Label>
                <Input
                  id="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={(e) => handleInputChange("pickupLocation", e.target.value)}
                  placeholder="Location name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pickupAddress">Address</Label>
                <Input
                  id="pickupAddress"
                  value={formData.pickupAddress}
                  onChange={(e) => handleInputChange("pickupAddress", e.target.value)}
                  placeholder="Street address"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pickupPhone">Phone</Label>
                <Input
                  id="pickupPhone"
                  value={formData.pickupPhone}
                  onChange={(e) => handleInputChange("pickupPhone", e.target.value)}
                  placeholder="Phone number"
                />
              </div>
            </div>
          </div>

          {/* Drop-off Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="sameAsPickup"
                checked={formData.sameAsPickup}
                onCheckedChange={handleSameAsPickupChange}
              />
              <Label htmlFor="sameAsPickup">Same as Pickup Location</Label>
            </div>
            
            {!formData.sameAsPickup && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Drop-off Location</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dropoffLocation">Drop-off Location</Label>
                    <Input
                      id="dropoffLocation"
                      value={formData.dropoffLocation}
                      onChange={(e) => handleInputChange("dropoffLocation", e.target.value)}
                      placeholder="Location name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dropoffAddress">Address</Label>
                    <Input
                      id="dropoffAddress"
                      value={formData.dropoffAddress}
                      onChange={(e) => handleInputChange("dropoffAddress", e.target.value)}
                      placeholder="Street address"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dropoffPhone">Phone</Label>
                    <Input
                      id="dropoffPhone"
                      value={formData.dropoffPhone}
                      onChange={(e) => handleInputChange("dropoffPhone", e.target.value)}
                      placeholder="Phone number"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Rental Info Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Rental Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="carType">Car Type</Label>
                <Input
                  id="carType"
                  value={formData.carType}
                  onChange={(e) => handleInputChange("carType", e.target.value)}
                  placeholder="e.g., Economy, SUV, Luxury"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mileageCharges">Mileage Charges</Label>
                <Input
                  id="mileageCharges"
                  value={formData.mileageCharges}
                  onChange={(e) => handleInputChange("mileageCharges", e.target.value)}
                  placeholder="e.g., $0.25/mile"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="carDetails">Car Details</Label>
                <Input
                  id="carDetails"
                  value={formData.carDetails}
                  onChange={(e) => handleInputChange("carDetails", e.target.value)}
                  placeholder="Additional details"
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
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

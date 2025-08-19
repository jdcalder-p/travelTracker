
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Save, X, ArrowLeft } from "lucide-react";

interface RestaurantModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

export function RestaurantModal({ open, onOpenChange, tripId }: RestaurantModalProps) {
  const [formData, setFormData] = useState({
    restaurant: "",
    date: "",
    time: "",
    timezone: "automatic",
    confirmation: "",
    address: "",
    phone: "",
    website: "",
    email: "",
    supplierContact: "",
    cuisine: "",
    partySize: "",
    dressCode: "",
    hoursOfOperation: "",
    priceRange: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log("Saving restaurant data:", formData);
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
            <DialogTitle className="text-xl font-semibold">Add Restaurant</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Restaurant Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Restaurant Details</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="restaurant">Enter Restaurant</Label>
                <Input
                  id="restaurant"
                  value={formData.restaurant}
                  onChange={(e) => handleInputChange("restaurant", e.target.value)}
                  placeholder="Enter restaurant name"
                />
              </div>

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

              <div className="space-y-2">
                <Label htmlFor="confirmation">Enter Confirmation</Label>
                <Input
                  id="confirmation"
                  value={formData.confirmation}
                  onChange={(e) => handleInputChange("confirmation", e.target.value)}
                  placeholder="Enter confirmation number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Enter Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Enter restaurant address"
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

          {/* Restaurant Info Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Restaurant Info</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cuisine">Enter Cuisine</Label>
                <Input
                  id="cuisine"
                  value={formData.cuisine}
                  onChange={(e) => handleInputChange("cuisine", e.target.value)}
                  placeholder="Enter cuisine type"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="partySize">Enter Party Size</Label>
                <Input
                  id="partySize"
                  value={formData.partySize}
                  onChange={(e) => handleInputChange("partySize", e.target.value)}
                  placeholder="Enter party size"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dressCode">Enter Dress Code</Label>
                <Input
                  id="dressCode"
                  value={formData.dressCode}
                  onChange={(e) => handleInputChange("dressCode", e.target.value)}
                  placeholder="Enter dress code"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hoursOfOperation">Enter Hours of Operation</Label>
                <Input
                  id="hoursOfOperation"
                  value={formData.hoursOfOperation}
                  onChange={(e) => handleInputChange("hoursOfOperation", e.target.value)}
                  placeholder="Enter hours of operation"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="priceRange">Enter Price Range</Label>
                <Input
                  id="priceRange"
                  value={formData.priceRange}
                  onChange={(e) => handleInputChange("priceRange", e.target.value)}
                  placeholder="Enter price range"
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


import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Save, X, ArrowLeft } from "lucide-react";

interface LodgingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

export function LodgingModal({ open, onOpenChange, tripId }: LodgingModalProps) {
  const [formData, setFormData] = useState({
    checkinDate: "",
    checkinTime: "",
    checkinTimezone: "automatic",
    checkoutDate: "",
    checkoutTime: "",
    checkoutTimezone: "automatic",
    lodgingName: "",
    address: "",
    confirmation: "",
    supplierPhone: "",
    supplierWebsite: "",
    supplierEmail: "",
    supplierContact: "",
    numberOfRooms: "",
    roomDescription: "",
  });

  const [errors, setErrors] = useState({
    checkinDate: false,
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing in required field
    if (field === "checkinDate" && value) {
      setErrors(prev => ({
        ...prev,
        checkinDate: false
      }));
    }
  };

  const handleSave = () => {
    // Validate required fields
    const newErrors = {
      checkinDate: !formData.checkinDate,
    };

    setErrors(newErrors);

    // If there are errors, don't save
    if (Object.values(newErrors).some(error => error)) {
      return;
    }

    // Here you would typically save the data to your backend
    console.log("Saving lodging data:", formData);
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
            <DialogTitle className="text-xl font-semibold">Add Lodging</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Check-in and Checkout Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Check-in and Checkout Details</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkinDate" className="flex items-center">
                    Check-in Date
                    <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="checkinDate"
                      type="date"
                      value={formData.checkinDate}
                      onChange={(e) => handleInputChange("checkinDate", e.target.value)}
                      placeholder="mm/dd/yyyy"
                      className={errors.checkinDate ? "border-red-500" : ""}
                      required
                    />
                    <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                  {errors.checkinDate && (
                    <p className="text-sm text-red-500">Check-in date is required</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkinTime">Check-in Time</Label>
                  <div className="relative">
                    <Input
                      id="checkinTime"
                      type="time"
                      value={formData.checkinTime}
                      onChange={(e) => handleInputChange("checkinTime", e.target.value)}
                      placeholder="hh:mm am/pm"
                    />
                    <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkinTimezone">Timezone</Label>
                  <Select
                    value={formData.checkinTimezone}
                    onValueChange={(value) => handleInputChange("checkinTimezone", value)}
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkoutDate">Checkout Date</Label>
                  <div className="relative">
                    <Input
                      id="checkoutDate"
                      type="date"
                      value={formData.checkoutDate}
                      onChange={(e) => handleInputChange("checkoutDate", e.target.value)}
                      placeholder="mm/dd/yyyy"
                    />
                    <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkoutTime">Checkout Time</Label>
                  <div className="relative">
                    <Input
                      id="checkoutTime"
                      type="time"
                      value={formData.checkoutTime}
                      onChange={(e) => handleInputChange("checkoutTime", e.target.value)}
                      placeholder="hh:mm am/pm"
                    />
                    <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkoutTimezone">Timezone</Label>
                  <Select
                    value={formData.checkoutTimezone}
                    onValueChange={(value) => handleInputChange("checkoutTimezone", value)}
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

          {/* Lodging Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Lodging Information</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="lodgingName">Enter Lodging Name</Label>
                <Input
                  id="lodgingName"
                  value={formData.lodgingName}
                  onChange={(e) => handleInputChange("lodgingName", e.target.value)}
                  placeholder="Enter lodging name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Enter Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Enter lodging address"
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

              <div className="space-y-2">
                <Label htmlFor="supplierPhone">Enter Supplier Phone</Label>
                <Input
                  id="supplierPhone"
                  type="tel"
                  value={formData.supplierPhone}
                  onChange={(e) => handleInputChange("supplierPhone", e.target.value)}
                  placeholder="Enter supplier phone number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplierWebsite">Enter Supplier Website</Label>
                <Input
                  id="supplierWebsite"
                  type="url"
                  value={formData.supplierWebsite}
                  onChange={(e) => handleInputChange("supplierWebsite", e.target.value)}
                  placeholder="https://example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplierEmail">Enter Supplier Email</Label>
                <Input
                  id="supplierEmail"
                  type="email"
                  value={formData.supplierEmail}
                  onChange={(e) => handleInputChange("supplierEmail", e.target.value)}
                  placeholder="Enter supplier email address"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplierContact">Enter Supplier Contact</Label>
                <Input
                  id="supplierContact"
                  value={formData.supplierContact}
                  onChange={(e) => handleInputChange("supplierContact", e.target.value)}
                  placeholder="Enter supplier contact name"
                />
              </div>
            </div>
          </div>

          {/* Room Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Room Information</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="numberOfRooms">Enter Number of Rooms</Label>
                <Input
                  id="numberOfRooms"
                  type="number"
                  value={formData.numberOfRooms}
                  onChange={(e) => handleInputChange("numberOfRooms", e.target.value)}
                  placeholder="Enter number of rooms"
                  min="1"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="roomDescription">Enter Room Description</Label>
                <Input
                  id="roomDescription"
                  value={formData.roomDescription}
                  onChange={(e) => handleInputChange("roomDescription", e.target.value)}
                  placeholder="Enter room description"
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

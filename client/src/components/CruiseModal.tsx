
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar, Clock, Save, X, ArrowLeft, Plus, Trash2 } from "lucide-react";

interface CruiseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

interface PortOfCall {
  id: string;
  portName: string;
  startDate: string;
  startTime: string;
  startTimezone: string;
  endDate: string;
  endTime: string;
  endTimezone: string;
  address: string;
}

export function CruiseModal({ open, onOpenChange, tripId }: CruiseModalProps) {
  const [formData, setFormData] = useState({
    cruiseLine: "",
    startDate: "",
    startTime: "",
    startTimezone: "automatic",
    endDate: "",
    endTime: "",
    endTimezone: "automatic",
    shipName: "",
    confirmation: "",
    startingPortName: "",
    startingPortAddress: "",
    endingPortName: "",
    endingPortAddress: "",
    sameAsStartingPort: false,
    cabinType: "",
    cabinNumber: "",
    dining: "",
  });

  const [portsOfCall, setPortsOfCall] = useState<PortOfCall[]>([]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSameAsStartingPortChange = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      sameAsStartingPort: checked,
      endingPortName: checked ? prev.startingPortName : "",
      endingPortAddress: checked ? prev.startingPortAddress : "",
    }));
  };

  const addPortOfCall = () => {
    const newPort: PortOfCall = {
      id: Date.now().toString(),
      portName: "",
      startDate: "",
      startTime: "",
      startTimezone: "automatic",
      endDate: "",
      endTime: "",
      endTimezone: "automatic",
      address: "",
    };
    setPortsOfCall(prev => [...prev, newPort]);
  };

  const removePortOfCall = (id: string) => {
    setPortsOfCall(prev => prev.filter(port => port.id !== id));
  };

  const updatePortOfCall = (id: string, field: string, value: string) => {
    setPortsOfCall(prev => prev.map(port => 
      port.id === id ? { ...port, [field]: value } : port
    ));
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log("Saving cruise data:", { ...formData, portsOfCall });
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
            <DialogTitle className="text-xl font-semibold">Add Cruise</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Cruise Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Cruise Details</h3>
            <div className="space-y-2">
              <Label htmlFor="cruiseLine">Enter Cruise Line</Label>
              <Input
                id="cruiseLine"
                value={formData.cruiseLine}
                onChange={(e) => handleInputChange("cruiseLine", e.target.value)}
                placeholder="Cruise line name"
              />
            </div>
            
            {/* Start Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <div className="relative">
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange("startDate", e.target.value)}
                  />
                  <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <div className="relative">
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => handleInputChange("startTime", e.target.value)}
                  />
                  <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="startTimezone">Timezone</Label>
                <Select
                  value={formData.startTimezone}
                  onValueChange={(value) => handleInputChange("startTimezone", value)}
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

            {/* End Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <div className="relative">
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleInputChange("endDate", e.target.value)}
                  />
                  <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <div className="relative">
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => handleInputChange("endTime", e.target.value)}
                  />
                  <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTimezone">Timezone</Label>
                <Select
                  value={formData.endTimezone}
                  onValueChange={(value) => handleInputChange("endTimezone", value)}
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

          {/* Ship Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Ship Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="shipName">Enter Ship Name</Label>
                <Input
                  id="shipName"
                  value={formData.shipName}
                  onChange={(e) => handleInputChange("shipName", e.target.value)}
                  placeholder="Ship name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmation">Enter Confirmation</Label>
                <Input
                  id="confirmation"
                  value={formData.confirmation}
                  onChange={(e) => handleInputChange("confirmation", e.target.value)}
                  placeholder="Confirmation number"
                />
              </div>
            </div>
          </div>

          {/* Starting Port Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Starting Port</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startingPortName">Enter Port Name</Label>
                <Input
                  id="startingPortName"
                  value={formData.startingPortName}
                  onChange={(e) => handleInputChange("startingPortName", e.target.value)}
                  placeholder="Port name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startingPortAddress">Enter Address</Label>
                <Input
                  id="startingPortAddress"
                  value={formData.startingPortAddress}
                  onChange={(e) => handleInputChange("startingPortAddress", e.target.value)}
                  placeholder="Port address"
                />
              </div>
            </div>
          </div>

          {/* Port of Call Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Port of Call</h3>
            </div>
            
            {portsOfCall.map((port) => (
              <div key={port.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Port {portsOfCall.indexOf(port) + 1}</h4>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removePortOfCall(port.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Port Name */}
                <div className="space-y-2">
                  <Label>Enter Port Name</Label>
                  <Input
                    value={port.portName}
                    onChange={(e) => updatePortOfCall(port.id, "portName", e.target.value)}
                    placeholder="Port name"
                  />
                </div>

                {/* Start Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <div className="relative">
                      <Input
                        type="date"
                        value={port.startDate}
                        onChange={(e) => updatePortOfCall(port.id, "startDate", e.target.value)}
                        placeholder="mm/dd/yyyy"
                      />
                      <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Start Time</Label>
                    <div className="relative">
                      <Input
                        type="time"
                        value={port.startTime}
                        onChange={(e) => updatePortOfCall(port.id, "startTime", e.target.value)}
                        placeholder="hh:mm am/pm"
                      />
                      <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Timezone</Label>
                    <Select
                      value={port.startTimezone}
                      onValueChange={(value) => updatePortOfCall(port.id, "startTimezone", value)}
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

                {/* End Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <div className="relative">
                      <Input
                        type="date"
                        value={port.endDate}
                        onChange={(e) => updatePortOfCall(port.id, "endDate", e.target.value)}
                        placeholder="mm/dd/yyyy"
                      />
                      <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>End Time</Label>
                    <div className="relative">
                      <Input
                        type="time"
                        value={port.endTime}
                        onChange={(e) => updatePortOfCall(port.id, "endTime", e.target.value)}
                        placeholder="hh:mm am/pm"
                      />
                      <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Timezone</Label>
                    <Select
                      value={port.endTimezone}
                      onValueChange={(value) => updatePortOfCall(port.id, "endTimezone", value)}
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

                {/* Address */}
                <div className="space-y-2">
                  <Label>Enter Address</Label>
                  <Input
                    value={port.address}
                    onChange={(e) => updatePortOfCall(port.id, "address", e.target.value)}
                    placeholder="Port address"
                  />
                </div>
              </div>
            ))}

            {/* Add Port Button */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addPortOfCall}
              className="flex items-center gap-2 w-full"
            >
              <Plus className="h-4 w-4" />
              Add a Port
            </Button>
          </div>

          {/* Ending Port Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="sameAsStartingPort"
                checked={formData.sameAsStartingPort}
                onCheckedChange={handleSameAsStartingPortChange}
              />
              <Label htmlFor="sameAsStartingPort">Same as Starting Port Location</Label>
            </div>
            
            {!formData.sameAsStartingPort && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Ending Port</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="endingPortName">Enter Port Name</Label>
                    <Input
                      id="endingPortName"
                      value={formData.endingPortName}
                      onChange={(e) => handleInputChange("endingPortName", e.target.value)}
                      placeholder="Port name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endingPortAddress">Enter Address</Label>
                    <Input
                      id="endingPortAddress"
                      value={formData.endingPortAddress}
                      onChange={(e) => handleInputChange("endingPortAddress", e.target.value)}
                      placeholder="Port address"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cabin and Dining Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Cabin and Dining Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cabinType">Enter Cabin Type</Label>
                <Input
                  id="cabinType"
                  value={formData.cabinType}
                  onChange={(e) => handleInputChange("cabinType", e.target.value)}
                  placeholder="e.g., Interior, Balcony, Suite"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cabinNumber">Enter Cabin Number</Label>
                <Input
                  id="cabinNumber"
                  value={formData.cabinNumber}
                  onChange={(e) => handleInputChange("cabinNumber", e.target.value)}
                  placeholder="Cabin number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dining">Enter Dining</Label>
                <Input
                  id="dining"
                  value={formData.dining}
                  onChange={(e) => handleInputChange("dining", e.target.value)}
                  placeholder="Dining preference"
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

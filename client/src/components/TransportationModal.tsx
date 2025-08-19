
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Save, X, Plus, Trash2 } from "lucide-react";

interface TransportationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

interface Transportation {
  id: string;
  confirmation: string;
  carrierName: string;
  departureLocation: string;
  departureDate: string;
  departureTime: string;
  departureTimezone: string;
  departureAddress: string;
  arrivalLocation: string;
  arrivalDate: string;
  arrivalTime: string;
  arrivalTimezone: string;
  arrivalAddress: string;
  vehicleDescription: string;
  numberOfPassengers: string;
}

export function TransportationModal({ open, onOpenChange, tripId }: TransportationModalProps) {
  const [transportations, setTransportations] = useState<Transportation[]>([
    {
      id: "1",
      confirmation: "",
      carrierName: "",
      departureLocation: "",
      departureDate: "",
      departureTime: "",
      departureTimezone: "automatic",
      departureAddress: "",
      arrivalLocation: "",
      arrivalDate: "",
      arrivalTime: "",
      arrivalTimezone: "automatic",
      arrivalAddress: "",
      vehicleDescription: "",
      numberOfPassengers: "",
    }
  ]);

  const timezones = [
    { value: "automatic", label: "Automatic Timezone" },
    { value: "EST", label: "Eastern Time (EST)" },
    { value: "CST", label: "Central Time (CST)" },
    { value: "MST", label: "Mountain Time (MST)" },
    { value: "PST", label: "Pacific Time (PST)" },
  ];

  const handleTransportationChange = (id: string, field: string, value: string) => {
    setTransportations(prev => prev.map(transportation => 
      transportation.id === id ? { ...transportation, [field]: value } : transportation
    ));
  };

  const addTransportation = () => {
    const newId = (transportations.length + 1).toString();
    const newTransportation: Transportation = {
      id: newId,
      confirmation: "",
      carrierName: "",
      departureLocation: "",
      departureDate: "",
      departureTime: "",
      departureTimezone: "automatic",
      departureAddress: "",
      arrivalLocation: "",
      arrivalDate: "",
      arrivalTime: "",
      arrivalTimezone: "automatic",
      arrivalAddress: "",
      vehicleDescription: "",
      numberOfPassengers: "",
    };
    setTransportations(prev => [...prev, newTransportation]);
  };

  const removeTransportation = (id: string) => {
    if (transportations.length > 1) {
      setTransportations(prev => prev.filter(transportation => transportation.id !== id));
    }
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log("Saving transportation data:", transportations);
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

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
            <DialogTitle>Add Transportation</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-8 py-4">
          {transportations.map((transportation, index) => (
            <div key={transportation.id} className="space-y-6 border rounded-lg p-6">
              {/* Transportation Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Transportation {index + 1}</h3>
                {transportations.length > 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeTransportation(transportation.id)}
                    className="text-red-600 border-red-200 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Remove Transportation
                  </Button>
                )}
              </div>

              {/* Transportation Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`confirmation-${transportation.id}`}>Enter Confirmation</Label>
                  <Input
                    id={`confirmation-${transportation.id}`}
                    value={transportation.confirmation}
                    onChange={(e) => handleTransportationChange(transportation.id, "confirmation", e.target.value)}
                    placeholder="Confirmation number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`carrierName-${transportation.id}`}>
                    Enter Carrier Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id={`carrierName-${transportation.id}`}
                    value={transportation.carrierName}
                    onChange={(e) => handleTransportationChange(transportation.id, "carrierName", e.target.value)}
                    placeholder="Carrier name"
                    required
                  />
                </div>
              </div>

              {/* Departure Section */}
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-800">Departure</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor={`departureLocation-${transportation.id}`}>Enter Location Name</Label>
                    <Input
                      id={`departureLocation-${transportation.id}`}
                      value={transportation.departureLocation}
                      onChange={(e) => handleTransportationChange(transportation.id, "departureLocation", e.target.value)}
                      placeholder="Departure location"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`departureDate-${transportation.id}`}>Departure Date</Label>
                      <Input
                        id={`departureDate-${transportation.id}`}
                        type="date"
                        value={transportation.departureDate}
                        onChange={(e) => handleTransportationChange(transportation.id, "departureDate", e.target.value)}
                        placeholder="mm/dd/yyyy"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`departureTime-${transportation.id}`}>Departure Time</Label>
                      <Input
                        id={`departureTime-${transportation.id}`}
                        type="time"
                        value={transportation.departureTime}
                        onChange={(e) => handleTransportationChange(transportation.id, "departureTime", e.target.value)}
                        placeholder="hh:mm am/pm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`departureTimezone-${transportation.id}`}>Timezone</Label>
                      <Select
                        value={transportation.departureTimezone}
                        onValueChange={(value) => handleTransportationChange(transportation.id, "departureTimezone", value)}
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
                    <Label htmlFor={`departureAddress-${transportation.id}`}>Enter Address</Label>
                    <Input
                      id={`departureAddress-${transportation.id}`}
                      value={transportation.departureAddress}
                      onChange={(e) => handleTransportationChange(transportation.id, "departureAddress", e.target.value)}
                      placeholder="Departure address"
                    />
                  </div>
                </div>
              </div>

              {/* Arrival Section */}
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-800">Arrival</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor={`arrivalLocation-${transportation.id}`}>Enter Location Name</Label>
                    <Input
                      id={`arrivalLocation-${transportation.id}`}
                      value={transportation.arrivalLocation}
                      onChange={(e) => handleTransportationChange(transportation.id, "arrivalLocation", e.target.value)}
                      placeholder="Arrival location"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`arrivalDate-${transportation.id}`}>Arrival Date</Label>
                      <Input
                        id={`arrivalDate-${transportation.id}`}
                        type="date"
                        value={transportation.arrivalDate}
                        onChange={(e) => handleTransportationChange(transportation.id, "arrivalDate", e.target.value)}
                        placeholder="mm/dd/yyyy"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`arrivalTime-${transportation.id}`}>Arrival Time</Label>
                      <Input
                        id={`arrivalTime-${transportation.id}`}
                        type="time"
                        value={transportation.arrivalTime}
                        onChange={(e) => handleTransportationChange(transportation.id, "arrivalTime", e.target.value)}
                        placeholder="hh:mm am/pm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`arrivalTimezone-${transportation.id}`}>Timezone</Label>
                      <Select
                        value={transportation.arrivalTimezone}
                        onValueChange={(value) => handleTransportationChange(transportation.id, "arrivalTimezone", value)}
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
                    <Label htmlFor={`arrivalAddress-${transportation.id}`}>Enter Address</Label>
                    <Input
                      id={`arrivalAddress-${transportation.id}`}
                      value={transportation.arrivalAddress}
                      onChange={(e) => handleTransportationChange(transportation.id, "arrivalAddress", e.target.value)}
                      placeholder="Arrival address"
                    />
                  </div>
                </div>
              </div>

              {/* Vehicle Info Section */}
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-800">Vehicle Info</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`vehicleDescription-${transportation.id}`}>Enter Vehicle Description</Label>
                    <Input
                      id={`vehicleDescription-${transportation.id}`}
                      value={transportation.vehicleDescription}
                      onChange={(e) => handleTransportationChange(transportation.id, "vehicleDescription", e.target.value)}
                      placeholder="Vehicle description"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`numberOfPassengers-${transportation.id}`}>Enter Number of Passengers</Label>
                    <Input
                      id={`numberOfPassengers-${transportation.id}`}
                      value={transportation.numberOfPassengers}
                      onChange={(e) => handleTransportationChange(transportation.id, "numberOfPassengers", e.target.value)}
                      placeholder="Number of passengers"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Add Transportation Button */}
          <div className="flex justify-center">
            <Button
              variant="outline"
              onClick={addTransportation}
              className="w-full max-w-md"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add a Transportation
            </Button>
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

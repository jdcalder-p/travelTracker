
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Save, X, ArrowLeft, Plus, Trash2 } from "lucide-react";

interface TrainRide {
  id: string;
  carrierName: string;
  trainNumber: string;
  departureStation: string;
  departureDate: string;
  departureTime: string;
  departureTimezone: string;
  departureAddress: string;
  arrivalStation: string;
  arrivalDate: string;
  arrivalTime: string;
  arrivalTimezone: string;
  arrivalAddress: string;
}

interface RailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tripId: string;
}

export function RailModal({ open, onOpenChange, tripId }: RailModalProps) {
  const [confirmation, setConfirmation] = useState("");
  const [trainType, setTrainType] = useState("");
  const [coachNumbers, setCoachNumbers] = useState("");
  const [trainClass, setTrainClass] = useState("");
  const [seats, setSeats] = useState("");

  const [trainRides, setTrainRides] = useState<TrainRide[]>([
    {
      id: "1",
      carrierName: "",
      trainNumber: "",
      departureStation: "",
      departureDate: "",
      departureTime: "",
      departureTimezone: "automatic",
      departureAddress: "",
      arrivalStation: "",
      arrivalDate: "",
      arrivalTime: "",
      arrivalTimezone: "automatic",
      arrivalAddress: "",
    }
  ]);

  const timezones = [
    { value: "automatic", label: "Automatic Timezone" },
    { value: "EST", label: "Eastern Time (EST)" },
    { value: "CST", label: "Central Time (CST)" },
    { value: "MST", label: "Mountain Time (MST)" },
    { value: "PST", label: "Pacific Time (PST)" },
  ];

  const handleTrainRideChange = (id: string, field: string, value: string) => {
    setTrainRides(prev => prev.map(ride => 
      ride.id === id ? { ...ride, [field]: value } : ride
    ));
  };

  const addTrainRide = () => {
    const newId = (trainRides.length + 1).toString();
    const newTrainRide: TrainRide = {
      id: newId,
      carrierName: "",
      trainNumber: "",
      departureStation: "",
      departureDate: "",
      departureTime: "",
      departureTimezone: "automatic",
      departureAddress: "",
      arrivalStation: "",
      arrivalDate: "",
      arrivalTime: "",
      arrivalTimezone: "automatic",
      arrivalAddress: "",
    };
    setTrainRides(prev => [...prev, newTrainRide]);
  };

  const removeTrainRide = (id: string) => {
    if (trainRides.length > 1) {
      setTrainRides(prev => prev.filter(ride => ride.id !== id));
    }
  };

  const handleSave = () => {
    const railData = {
      confirmation,
      trainRides,
      trainType,
      coachNumbers,
      trainClass,
      seats,
    };
    console.log("Saving rail data:", railData);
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
            <DialogTitle className="text-xl font-semibold">Add Rail</DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Confirmation Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Confirmation</h3>
            <div className="space-y-2">
              <Label htmlFor="confirmation">Enter Confirmation</Label>
              <Input
                id="confirmation"
                value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)}
                placeholder="Enter confirmation number"
              />
            </div>
          </div>

          {/* Train Rides Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Train Rides</h3>
            {trainRides.map((trainRide, index) => (
              <div key={trainRide.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-md font-medium">Train Ride {index + 1}</h4>
                  {trainRides.length > 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeTrainRide(trainRide.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Remove
                    </Button>
                  )}
                </div>

                {/* Train Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`carrierName-${trainRide.id}`}>Enter Carrier Name</Label>
                    <Input
                      id={`carrierName-${trainRide.id}`}
                      value={trainRide.carrierName}
                      onChange={(e) => handleTrainRideChange(trainRide.id, "carrierName", e.target.value)}
                      placeholder="Enter carrier name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`trainNumber-${trainRide.id}`}>Enter Train Number</Label>
                    <Input
                      id={`trainNumber-${trainRide.id}`}
                      value={trainRide.trainNumber}
                      onChange={(e) => handleTrainRideChange(trainRide.id, "trainNumber", e.target.value)}
                      placeholder="Enter train number"
                    />
                  </div>
                </div>

                {/* Departure Section */}
                <div className="space-y-4">
                  <h5 className="text-sm font-medium text-gray-700">Departure</h5>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor={`departureStation-${trainRide.id}`}>Enter Departure Station</Label>
                      <Input
                        id={`departureStation-${trainRide.id}`}
                        value={trainRide.departureStation}
                        onChange={(e) => handleTrainRideChange(trainRide.id, "departureStation", e.target.value)}
                        placeholder="Enter departure station"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`departureDate-${trainRide.id}`}>Departure Date</Label>
                        <div className="relative">
                          <Input
                            id={`departureDate-${trainRide.id}`}
                            type="date"
                            value={trainRide.departureDate}
                            onChange={(e) => handleTrainRideChange(trainRide.id, "departureDate", e.target.value)}
                            placeholder="mm/dd/yyyy"
                          />
                          <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`departureTime-${trainRide.id}`}>Departure Time</Label>
                        <div className="relative">
                          <Input
                            id={`departureTime-${trainRide.id}`}
                            type="time"
                            value={trainRide.departureTime}
                            onChange={(e) => handleTrainRideChange(trainRide.id, "departureTime", e.target.value)}
                            placeholder="hh:mm am/pm"
                          />
                          <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`departureTimezone-${trainRide.id}`}>Timezone</Label>
                        <Select
                          value={trainRide.departureTimezone}
                          onValueChange={(value) => handleTrainRideChange(trainRide.id, "departureTimezone", value)}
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
                      <Label htmlFor={`departureAddress-${trainRide.id}`}>Enter Address</Label>
                      <Input
                        id={`departureAddress-${trainRide.id}`}
                        value={trainRide.departureAddress}
                        onChange={(e) => handleTrainRideChange(trainRide.id, "departureAddress", e.target.value)}
                        placeholder="Enter departure address"
                      />
                    </div>
                  </div>
                </div>

                {/* Arrival Section */}
                <div className="space-y-4">
                  <h5 className="text-sm font-medium text-gray-700">Arrival</h5>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor={`arrivalStation-${trainRide.id}`}>Enter Arrival Station</Label>
                      <Input
                        id={`arrivalStation-${trainRide.id}`}
                        value={trainRide.arrivalStation}
                        onChange={(e) => handleTrainRideChange(trainRide.id, "arrivalStation", e.target.value)}
                        placeholder="Enter arrival station"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`arrivalDate-${trainRide.id}`}>Arrival Date</Label>
                        <div className="relative">
                          <Input
                            id={`arrivalDate-${trainRide.id}`}
                            type="date"
                            value={trainRide.arrivalDate}
                            onChange={(e) => handleTrainRideChange(trainRide.id, "arrivalDate", e.target.value)}
                            placeholder="mm/dd/yyyy"
                          />
                          <Calendar className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`arrivalTime-${trainRide.id}`}>Arrival Time</Label>
                        <div className="relative">
                          <Input
                            id={`arrivalTime-${trainRide.id}`}
                            type="time"
                            value={trainRide.arrivalTime}
                            onChange={(e) => handleTrainRideChange(trainRide.id, "arrivalTime", e.target.value)}
                            placeholder="hh:mm am/pm"
                          />
                          <Clock className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor={`arrivalTimezone-${trainRide.id}`}>Timezone</Label>
                        <Select
                          value={trainRide.arrivalTimezone}
                          onValueChange={(value) => handleTrainRideChange(trainRide.id, "arrivalTimezone", value)}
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
                      <Label htmlFor={`arrivalAddress-${trainRide.id}`}>Enter Address</Label>
                      <Input
                        id={`arrivalAddress-${trainRide.id}`}
                        value={trainRide.arrivalAddress}
                        onChange={(e) => handleTrainRideChange(trainRide.id, "arrivalAddress", e.target.value)}
                        placeholder="Enter arrival address"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Add Train Ride Button */}
            <Button
              variant="outline"
              onClick={addTrainRide}
              className="w-full border-dashed border-2 border-gray-300 hover:border-gray-400"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add a Train Ride
            </Button>
          </div>

          {/* Train and Service Info Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Train and Service Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="trainType">Enter Train Type</Label>
                <Input
                  id="trainType"
                  value={trainType}
                  onChange={(e) => setTrainType(e.target.value)}
                  placeholder="Enter train type"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="coachNumbers">Enter Coach Number(s)</Label>
                <Input
                  id="coachNumbers"
                  value={coachNumbers}
                  onChange={(e) => setCoachNumbers(e.target.value)}
                  placeholder="Enter coach number(s)"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="trainClass">Enter Class</Label>
                <Input
                  id="trainClass"
                  value={trainClass}
                  onChange={(e) => setTrainClass(e.target.value)}
                  placeholder="Enter class"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seats">Enter Seat(s)</Label>
                <Input
                  id="seats"
                  value={seats}
                  onChange={(e) => setSeats(e.target.value)}
                  placeholder="Enter seat(s)"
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

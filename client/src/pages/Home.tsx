import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Globe, Calendar, CheckCircle, Lightbulb, Plus, LogOut, User, Grid3X3, List } from "lucide-react";
import { TripModal } from "@/components/TripModal";
import { TripCard } from "@/components/TripCard";
import { TripDetailsModal } from "@/components/TripDetailsModal";
import { SignUpModal } from "@/components/SignUpModal";
import { ProfileModal } from "@/components/ProfileModal";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Trip } from "@shared/schema";

type TripStatus = "All" | "Past" | "Upcoming" | "Planned" | "Lived";

export default function Home() {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [activeFilter, setActiveFilter] = useState<TripStatus>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [tripToDelete, setTripToDelete] = useState<Trip | null>(null);
  const [signUpModalOpen, setSignUpModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [viewingTrip, setViewingTrip] = useState<Trip | null>(null);
  const [viewMode, setViewMode] = useState<"card" | "list">("card");

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, authLoading, toast]);

  const { data: trips = [], isLoading } = useQuery<Trip[]>({
    queryKey: ["/api/trips"],
    retry: false,
  });

  const deleteMutation = useMutation({
    mutationFn: async (tripId: string) => {
      await apiRequest("DELETE", `/api/trips/${tripId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
      toast({
        title: "Success",
        description: "Trip deleted successfully!",
      });
      setDeleteDialogOpen(false);
      setTripToDelete(null);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete trip. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredTrips = trips.filter((trip) => {
    if (activeFilter === "All") return true;
    return trip.status === activeFilter;
  });

  const stats = {
    past: trips.filter((trip) => trip.status === "Past").length,
    upcoming: trips.filter((trip) => trip.status === "Upcoming").length,
    planned: trips.filter((trip) => trip.status === "Planned").length,
    lived: trips.filter((trip) => trip.status === "Lived").length,
  };

  const handleEditTrip = (trip: Trip) => {
    setEditingTrip(trip);
    setModalOpen(true);
  };

  const handleDeleteTrip = (trip: Trip) => {
    setTripToDelete(trip);
    setDeleteDialogOpen(true);
  };

  const handleAddTrip = () => {
    setEditingTrip(null);
    setModalOpen(true);
  };

  const handleViewDetails = (trip: Trip) => {
    setViewingTrip(trip);
    setDetailsModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setEditingTrip(null);
  };

  const handleDetailsModalClose = () => {
    setDetailsModalOpen(false);
    setViewingTrip(null);
  };

  const confirmDelete = () => {
    if (tripToDelete) {
      deleteMutation.mutate(tripToDelete.id);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  const userInitials = user?.firstName && user?.lastName 
    ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
    : user?.email ? user.email[0].toUpperCase() 
    : "U";

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 min-w-0">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-slate-800">TravelTracker</span>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
              <div className="hidden md:flex items-center space-x-3 text-sm text-slate-600 truncate">
                <span className="truncate">{user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.email}</span>
              </div>
              <div className="flex items-center space-x-1 sm:space-x-2">
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarImage src={user?.profileImageUrl || undefined} />
                  <AvatarFallback className="bg-primary text-white text-sm font-medium">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  variant="outline" 
                  onClick={() => setProfileModalOpen(true)}
                  className="hidden sm:flex"
                >
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setProfileModalOpen(true)}
                  className="sm:hidden"
                  size="sm"
                >
                  <User className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" asChild className="flex-shrink-0">
                  <a href="/api/logout">
                    <LogOut className="h-4 w-4 sm:mr-2" />
                    <span className="hidden sm:inline">Logout</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 overflow-x-hidden">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Your Travel Journey</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Track your adventures, plan future trips, and relive amazing memories from around the world.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="mb-8">
            {/* Mobile: 2x2 grid with specific order */}
            <div className="grid grid-cols-2 gap-4 lg:hidden">
              {/* First row: Past Trips and Upcoming */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-600">Past Trips</p>
                      <p className="text-xl font-bold text-slate-800">{stats.past}</p>
                    </div>
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-600">Upcoming</p>
                      <p className="text-xl font-bold text-slate-800">{stats.upcoming}</p>
                    </div>
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Second row: Lived and Planned */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-600">Lived</p>
                      <p className="text-xl font-bold text-slate-800">{stats.lived}</p>
                    </div>
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Globe className="h-4 w-4 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-600">Planned</p>
                      <p className="text-xl font-bold text-slate-800">{stats.planned}</p>
                    </div>
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Lightbulb className="h-4 w-4 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Desktop: Single row */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600">Past Trips</p>
                      <p className="text-2xl font-bold text-slate-800">{stats.past}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600">Upcoming</p>
                      <p className="text-2xl font-bold text-slate-800">{stats.upcoming}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600">Lived</p>
                      <p className="text-2xl font-bold text-slate-800">{stats.lived}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Globe className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-600">Planned</p>
                      <p className="text-2xl font-bold text-slate-800">{stats.planned}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Lightbulb className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Filter Tabs and Add Button */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0 overflow-x-hidden">
          <div className="grid grid-cols-4 gap-1 w-full sm:flex sm:flex-wrap sm:gap-2 sm:w-auto">
            {["Past", "Upcoming", "Planned", "Lived"].map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                className={`text-xs sm:text-sm px-1 sm:px-3 py-1 sm:py-2 flex-1 sm:flex-none min-w-0 ${
                  activeFilter === filter ? (filter === "Past" ? "bg-green-600 hover:bg-green-700 border-green-600" : filter === "Upcoming" ? "bg-blue-600 hover:bg-blue-700 border-blue-600" : filter === "Planned" ? "bg-purple-600 hover:bg-purple-700 border-purple-600" : "bg-orange-600 hover:bg-orange-700 border-orange-600") : ""
                }`}
                onClick={() => setActiveFilter(filter as TripStatus)}
              >
                <span className="truncate text-center">
                  {filter} ({filter === "Past" ? stats.past : filter === "Upcoming" ? stats.upcoming : filter === "Planned" ? stats.planned : stats.lived})
                </span>
              </Button>
            ))}
          </div>

          <div className="flex items-center justify-between w-full gap-2">
            <Button onClick={handleAddTrip} className="shadow-lg hover:shadow-xl flex-1 sm:flex-none truncate">
              <Plus className="h-4 w-4 mr-1 sm:mr-2 flex-shrink-0" />
              <span className="truncate">
                {activeFilter === "Lived" ? "Add Location" : "Add Trip"}
              </span>
            </Button>
            <div className="flex items-center border rounded-lg p-1 flex-shrink-0">
              <Button
                variant={viewMode === "card" ? "default" : "ghost"}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setViewMode("card")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Trips Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-slate-600">Loading your trips...</p>
          </div>
        ) : filteredTrips.length > 0 ? (
          viewMode === "card" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onEdit={handleEditTrip}
                  onDelete={handleDeleteTrip}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onEdit={handleEditTrip}
                  onDelete={handleDeleteTrip}
                  onViewDetails={handleViewDetails}
                  viewMode="list"
                />
              ))}
            </div>
          )
        ) : (
          // Empty State
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-12 w-12 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-600 mb-2">
              {activeFilter === "All" ? "No trips found" : `No ${activeFilter.toLowerCase()} trips`}
            </h3>
            <p className="text-slate-500 mb-6">
              {activeFilter === "All" 
                ? "Start tracking your adventures by adding your first trip!"
                : `You don't have any ${activeFilter.toLowerCase()} trips yet.`
              }
            </p>
            <Button onClick={handleAddTrip}>
              <Plus className="h-4 w-4 mr-2" />
              {activeFilter === "Lived" ? "Add Your First Lived Location" : "Add Your First Trip"}
            </Button>
          </div>
        )}
      </main>

      {/* Trip Modal */}
      <TripModal
        open={modalOpen}
        onOpenChange={handleModalClose}
        trip={editingTrip}
        defaultStatus={activeFilter !== "All" ? activeFilter : undefined}
      />

      {/* SignUp Modal */}
      <SignUpModal
        open={signUpModalOpen}
        onOpenChange={setSignUpModalOpen}
      />

      {/* Profile Modal */}
      <ProfileModal
        open={profileModalOpen}
        onOpenChange={setProfileModalOpen}
      />

      {/* Trip Details Modal */}
      <TripDetailsModal
        open={detailsModalOpen}
        onOpenChange={handleDetailsModalClose}
        trip={viewingTrip}
        onEdit={(trip) => {
          setDetailsModalOpen(false);
          handleEditTrip(trip);
        }}
        onDelete={(trip) => {
          setDetailsModalOpen(false);
          handleDeleteTrip(trip);
        }}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Trip</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{tripToDelete?.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              disabled={deleteMutation.isPending}
              className="bg-red-600 hover:bg-red-700"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
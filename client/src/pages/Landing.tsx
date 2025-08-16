import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Globe, MapPin, Calendar, Star, CheckCircle } from "lucide-react";
import { SignUpModal } from "@/components/SignUpModal";

export default function Landing() {
  const [signUpModalOpen, setSignUpModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-slate-800">TravelTracker</span>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" asChild>
                <a href="/api/login">Sign In</a>
              </Button>
              <Button onClick={() => setSignUpModalOpen(true)}>
                Create Account
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-6">
            Track Your Travel
            <span className="text-primary block">Adventures</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Organize your trips, plan future adventures, and relive amazing memories 
            from around the world. Your personal travel companion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" onClick={() => setSignUpModalOpen(true)} className="text-lg px-8 py-4">
              Create Free Account
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-4">
              <a href="/api/login">Sign In</a>
            </Button>
          </div>
        </div>

        {/* Account Creation Info */}
        <div className="text-center mb-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">How to Get Started</h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-slate-600 mb-4">
              Creating your account is quick and easy! Simply click "Create Free Account" and you'll be guided through our secure signup process.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-slate-500">
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                Free forever
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                No credit card required
              </span>
              <span className="flex items-center">
                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                Setup in seconds
              </span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Track Destinations</h3>
              <p className="text-slate-600">
                Keep track of all the amazing places you've visited and want to explore.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Plan Future Trips</h3>
              <p className="text-slate-600">
                Organize upcoming adventures and keep track of your travel wishlist.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Relive Memories</h3>
              <p className="text-slate-600">
                Browse through your past adventures and cherish those special moments.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Ready to Start Tracking?
          </h2>
          <p className="text-lg text-slate-600 mb-6">
            Join thousands of travelers who use TravelTracker to organize their adventures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" onClick={() => setSignUpModalOpen(true)} className="text-lg px-8 py-4">
              Create Free Account
            </Button>
            <p className="text-sm text-slate-500">
              Already have an account? <a href="/api/login" className="text-primary hover:underline">Sign in here</a>
            </p>
          </div>
        </div>
      </main>

      {/* SignUp Modal */}
      <SignUpModal
        open={signUpModalOpen}
        onOpenChange={setSignUpModalOpen}
      />
    </div>
  );
}

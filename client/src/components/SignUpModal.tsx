import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { UserPlus, ArrowRight, Shield, Zap, Heart } from "lucide-react";

interface SignUpModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignUpModal({ open, onOpenChange }: SignUpModalProps) {
  const handleCreateAccount = () => {
    window.location.href = "/api/login";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <UserPlus className="h-5 w-5 text-primary" />
            <span>Create Your Free Account</span>
          </DialogTitle>
          <DialogDescription>
            Join TravelTracker and start organizing your adventures today!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Benefits */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Heart className="h-4 w-4 text-green-600" />
              </div>
              <span className="text-slate-600">Completely free forever</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Zap className="h-4 w-4 text-blue-600" />
              </div>
              <span className="text-slate-600">Setup takes less than 30 seconds</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Shield className="h-4 w-4 text-purple-600" />
              </div>
              <span className="text-slate-600">Your data is secure and private</span>
            </div>
          </div>

          {/* Process explanation */}
          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="font-medium text-slate-800 mb-2">What happens next:</h4>
            <ol className="text-sm text-slate-600 space-y-1">
              <li>1. You'll be taken to our secure signup page</li>
              <li>2. Create your account with your email</li>
              <li>3. Start tracking your travel adventures!</li>
            </ol>
          </div>

          {/* Action buttons */}
          <div className="flex space-x-3 pt-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Maybe Later
            </Button>
            <Button
              className="flex-1"
              onClick={handleCreateAccount}
            >
              Create Account
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>

          {/* Sign in link */}
          <div className="text-center">
            <p className="text-xs text-slate-500">
              Already have an account?{" "}
              <button
                onClick={handleCreateAccount}
                className="text-primary hover:underline"
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
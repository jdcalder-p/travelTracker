import {
  users,
  trips,
  type User,
  type UpsertUser,
  type Trip,
  type InsertTrip,
  type UpdateTrip,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

// Helper function to normalize flexible date strings to standardized format and Date objects
function normalizeFlexibleDate(dateStr: string | null, precision: string | null): Date | null {
  if (!dateStr) return null;

  const trimmed = dateStr.trim();

  if (precision === "year") {
    const year = parseInt(trimmed);
    if (year >= 1900 && year <= 2100) {
      return new Date(year, 0, 1); // January 1st of that year
    }
  }

  if (precision === "month-year") {
    // Handle various month-year formats
    if (trimmed.includes("/")) {
      // Format like "01/2024"
      const [month, year] = trimmed.split("/");
      const monthNum = parseInt(month) - 1; // Convert to 0-based month
      const yearNum = parseInt(year);
      if (monthNum >= 0 && monthNum <= 11 && yearNum >= 1900 && yearNum <= 2100) {
        return new Date(yearNum, monthNum, 1);
      }
    } else {
      // Format like "January 2024"
      const monthNames = [
        'january', 'february', 'march', 'april', 'may', 'june',
        'july', 'august', 'september', 'october', 'november', 'december'
      ];
      const parts = trimmed.split(' ');
      if (parts.length === 2) {
        const monthName = parts[0].toLowerCase();
        const year = parseInt(parts[1]);
        const month = monthNames.findIndex(name => name.startsWith(monthName));
        if (month >= 0 && month <= 11 && year >= 1900 && year <= 2100) {
          return new Date(year, month, 1);
        }
      }
    }
  }

  // Try parsing as a standard date
  const dateAttempt = new Date(trimmed);
  if (!isNaN(dateAttempt.getTime())) {
    return dateAttempt;
  }

  return null;
}

// Helper function to standardize date storage format
function standardizeDateFormat(dateStr: string | null, precision: string | null): string | null {
  if (!dateStr) return null;

  const date = normalizeFlexibleDate(dateStr, precision);
  if (!date) return dateStr; // Return original if can't parse

  // Always format as "Jan 15, 2025" format for storage
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Trip operations
  getUserTrips(userId: string): Promise<Trip[]>;
  createTrip(userId: string, trip: InsertTrip): Promise<Trip>;
  updateTrip(userId: string, tripId: string, trip: UpdateTrip): Promise<Trip | undefined>;
  deleteTrip(userId: string, tripId: string): Promise<boolean>;
  getTrip(userId: string, tripId: string): Promise<Trip | undefined>;

  // Profile operations
  getUserProfile(userId: string): Promise<any>;
  saveUserProfile(userId: string, profileData: any): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Trip operations
  async getUserTrips(userId: string): Promise<Trip[]> {
    return await db.select().from(trips).where(eq(trips.userId, userId)).orderBy(desc(trips.createdAt));
  }

  async createTrip(userId: string, trip: InsertTrip): Promise<Trip> {
    const tripData = {
      ...trip,
      userId,
      startDate: standardizeDateFormat(trip.startDate, trip.startDatePrecision),
      endDate: standardizeDateFormat(trip.endDate, trip.endDatePrecision),
      startDateNormalized: normalizeFlexibleDate(trip.startDate, trip.startDatePrecision),
      endDateNormalized: normalizeFlexibleDate(trip.endDate, trip.endDatePrecision),
    };

    const [newTrip] = await db.insert(trips).values(tripData).returning();
    return newTrip;
  }

  async updateTrip(userId: string, tripId: string, trip: UpdateTrip): Promise<Trip | undefined> {
    const updateData = {
      ...trip,
      updatedAt: new Date(),
      startDate: trip.startDate ? standardizeDateFormat(trip.startDate, trip.startDatePrecision) : undefined,
      endDate: trip.endDate ? standardizeDateFormat(trip.endDate, trip.endDatePrecision) : undefined,
      startDateNormalized: trip.startDate ? normalizeFlexibleDate(trip.startDate, trip.startDatePrecision) : undefined,
      endDateNormalized: trip.endDate ? normalizeFlexibleDate(trip.endDate, trip.endDatePrecision) : undefined,
    };

    const [updatedTrip] = await db
      .update(trips)
      .set(updateData)
      .where(and(eq(trips.id, tripId), eq(trips.userId, userId)))
      .returning();

    return updatedTrip;
  }

  async deleteTrip(userId: string, tripId: string): Promise<boolean> {
    try {
      const deleted = await db.delete(trips)
        .where(
          and(
            eq(trips.id, tripId),
            eq(trips.userId, userId)
          )
        );

      return Array.isArray(deleted) ? deleted.length > 0 : Boolean(deleted);
    } catch (error) {
      console.error("Error deleting trip:", error);
      throw error;
    }
  }

  async getUserProfile(userId: string): Promise<any> {
    try {
      const result = await db.select()
        .from(users)
        .where(eq(users.id, userId))
        .limit(1);

      const user = result[0];
      if (user?.profileData) {
        return JSON.parse(user.profileData);
      }
      return null;
    } catch (error) {
      console.error("Error fetching user profile:", error);
      throw error;
    }
  }

  async saveUserProfile(userId: string, profileData: any): Promise<any> {
    try {
      const updateData: any = {
        profileData: JSON.stringify(profileData),
        name: `${profileData.firstName} ${profileData.lastName}`.trim() || null
      };

      // If a profile photo is provided, save it as the user's profile image URL
      if (profileData.profilePhoto) {
        updateData.profileImageUrl = profileData.profilePhoto;
      }

      await db.update(users)
        .set(updateData)
        .where(eq(users.id, userId));

      return profileData;
    } catch (error) {
      console.error("Error saving user profile:", error);
      throw error;
    }
  }

  async getTrip(userId: string, tripId: string): Promise<Trip | undefined> {
    const [trip] = await db
      .select()
      .from(trips)
      .where(and(eq(trips.id, tripId), eq(trips.userId, userId)));
    return trip;
  }
}

export const storage = new DatabaseStorage();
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

// Helper function to normalize flexible date strings to Date objects
function parseFlexibleDate(dateStr: string): Date | null {
  if (!dateStr?.trim()) return null;

  const trimmed = dateStr.trim();

  // Year only (e.g., "2024")
  if (/^\d{4}$/.test(trimmed)) {
    const year = parseInt(trimmed);
    if (year >= 1900 && year <= 2100) {
      return new Date(year, 0, 1); // January 1st of that year
    }
  }

  // Month/Year patterns
  const monthYearPatterns = [
    /^(\w+)\s+(\d{4})$/, // "January 2024"
    /^(\d{1,2})\/(\d{4})$/, // "01/2024"
  ];

  for (const pattern of monthYearPatterns) {
    const match = trimmed.match(pattern);
    if (match) {
      const [, monthStr, yearStr] = match;
      const year = parseInt(yearStr);

      let month: number;
      if (/^\d+$/.test(monthStr)) {
        month = parseInt(monthStr) - 1; // Convert to 0-based month
      } else {
        // Try to parse month name
        const monthNames = [
          'january', 'february', 'march', 'april', 'may', 'june',
          'july', 'august', 'september', 'october', 'november', 'december'
        ];
        const shortMonthNames = [
          'jan', 'feb', 'mar', 'apr', 'may', 'jun',
          'jul', 'aug', 'sep', 'oct', 'nov', 'dec'
        ];

        const monthIndex = monthNames.findIndex(name => 
          name.startsWith(monthStr.toLowerCase())
        );
        const shortMonthIndex = shortMonthNames.findIndex(name => 
          name === monthStr.toLowerCase()
        );

        month = monthIndex !== -1 ? monthIndex : shortMonthIndex;
      }

      if (month >= 0 && month <= 11 && year >= 1900 && year <= 2100) {
        return new Date(year, month, 1);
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
    // Parse and normalize dates
    const startDateNormalized = trip.startDate ? parseFlexibleDate(trip.startDate) : null;
    const endDateNormalized = trip.endDate ? parseFlexibleDate(trip.endDate) : null;

    const [newTrip] = await db
      .insert(trips)
      .values({ 
        ...trip, 
        userId,
        startDateNormalized,
        endDateNormalized 
      })
      .returning();
    return newTrip;
  }

  async updateTrip(userId: string, tripId: string, tripData: UpdateTrip): Promise<Trip | undefined> {
    // Parse and normalize dates if provided
    const startDateNormalized = tripData.startDate ? parseFlexibleDate(tripData.startDate) : undefined;
    const endDateNormalized = tripData.endDate ? parseFlexibleDate(tripData.endDate) : undefined;

    const updateData: any = { 
      ...tripData, 
      updatedAt: new Date() 
    };

    if (startDateNormalized !== undefined) {
      updateData.startDateNormalized = startDateNormalized;
    }
    if (endDateNormalized !== undefined) {
      updateData.endDateNormalized = endDateNormalized;
    }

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
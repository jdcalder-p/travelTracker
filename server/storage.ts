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
import { eq, and } from "drizzle-orm";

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
    return await db.select().from(trips).where(eq(trips.userId, userId)).orderBy(trips.createdAt);
  }

  async createTrip(userId: string, trip: InsertTrip): Promise<Trip> {
    const [newTrip] = await db
      .insert(trips)
      .values({ ...trip, userId })
      .returning();
    return newTrip;
  }

  async updateTrip(userId: string, tripId: string, tripData: UpdateTrip): Promise<Trip | undefined> {
    const [updatedTrip] = await db
      .update(trips)
      .set({ ...tripData, updatedAt: new Date() })
      .where(and(eq(trips.id, tripId), eq(trips.userId, userId)))
      .returning();
    return updatedTrip;
  }

  async deleteTrip(userId: string, tripId: string): Promise<boolean> {
    const result = await db
      .delete(trips)
      .where(and(eq(trips.id, tripId), eq(trips.userId, userId)));
    return (result.rowCount ?? 0) > 0;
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

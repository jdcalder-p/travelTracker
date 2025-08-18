import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Itinerary item schema
export const itineraryItemSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  type: z.enum(["hotel", "airline", "train", "car", "activity", "restaurant", "other"]).default("activity"),
  address: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().nullable().optional(),
  country: z.string().min(1, "Country is required"),
  countryCode: z.string().min(2, "Country code is required"),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  startDatePrecision: z.enum(["full", "month-year", "year"]).optional(),
  endDatePrecision: z.enum(["full", "month-year", "year"]).optional(),
  notes: z.string().optional(),
});

export type ItineraryItem = z.infer<typeof itineraryItemSchema>;

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  name: varchar("name"),
  profileData: text("profile_data"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Trips table
export const trips = pgTable("trips", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  address: text("address"),
  city: text("city").notNull(),
  country: text("country").notNull(),
  countryCode: varchar("country_code", { length: 2 }).notNull(),
  state: text("state"), // U.S. state when country is United States
  status: varchar("status", { length: 20 }).notNull(), // Past, Upcoming, Planned
  startDate: text("start_date"), // Flexible date format storage (original input)
  endDate: text("end_date"), // Flexible date format storage (original input)
  startDatePrecision: varchar("start_date_precision", { length: 20 }), // "full", "month-year", or "year"
  endDatePrecision: varchar("end_date_precision", { length: 20 }), // "full", "month-year", or "year"
  startDateNormalized: timestamp("start_date_normalized"), // Normalized date for sorting/filtering
  endDateNormalized: timestamp("end_date_normalized"), // Normalized date for sorting/filtering
  notes: text("notes"), // Freeform text notes about the trip
  imageUrl: text("image_url"), // Custom uploaded image URL
  itinerary: jsonb("itinerary").$type<ItineraryItem[]>().default([]), // Array of itinerary items
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertTripSchema = createInsertSchema(trips).pick({
  title: true,
  address: true,
  city: true,
  country: true,
  countryCode: true,
  state: true,
  status: true,
  startDate: true,
  endDate: true,
  startDatePrecision: true,
  endDatePrecision: true,
  notes: true,
  imageUrl: true,
  itinerary: true,
}).extend({
  status: z.enum(["Past", "Upcoming", "Planned", "Lived"]),
  state: z.string().nullable().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  startDatePrecision: z.enum(["full", "month-year", "year"]).optional(),
  endDatePrecision: z.enum(["full", "month-year", "year"]).optional(),
  notes: z.string().optional(),
  imageUrl: z.string().optional(),
  itinerary: z.array(itineraryItemSchema).optional().default([]),
});

export const updateTripSchema = insertTripSchema.partial();

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Trip = typeof trips.$inferSelect;
export type InsertTrip = z.infer<typeof insertTripSchema>;
export type UpdateTrip = z.infer<typeof updateTripSchema>;

// Auth user type with additional claims
export type AuthUser = {
  id: string;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  profileImageUrl?: string | null;
  createdAt?: Date | null;
  updatedAt?: Date | null;
};
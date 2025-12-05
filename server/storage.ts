import { 
  type User, 
  type InsertUser,
  type Vehicle,
  type InsertVehicle,
  type HealthMetrics,
  type InsertHealthMetrics,
  type Alert,
  type InsertAlert,
  type ServiceCenter,
  type InsertServiceCenter,
  type Booking,
  type InsertBooking,
  type PartsVerification,
  type InsertPartsVerification,
  type LoyaltyPoints,
  type InsertLoyaltyPoints,
  users,
  vehicles,
  healthMetrics,
  alerts,
  serviceCenters,
  bookings,
  partsVerification,
  loyaltyPoints
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Vehicle methods
  getVehicle(id: number): Promise<Vehicle | undefined>;
  getVehiclesByUserId(userId: string): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Health Metrics methods
  getLatestHealthMetrics(vehicleId: number): Promise<HealthMetrics | undefined>;
  createHealthMetrics(metrics: InsertHealthMetrics): Promise<HealthMetrics>;
  
  // Alert methods
  getAlertsByVehicleId(vehicleId: number): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  markAlertAsRead(id: number): Promise<void>;
  
  // Service Center methods
  getAllServiceCenters(): Promise<ServiceCenter[]>;
  getServiceCenter(id: number): Promise<ServiceCenter | undefined>;
  createServiceCenter(center: InsertServiceCenter): Promise<ServiceCenter>;
  
  // Booking methods
  getBooking(id: number): Promise<Booking | undefined>;
  getBookingsByUserId(userId: string): Promise<Booking[]>;
  getBookingsByServiceCenterId(centerId: number): Promise<Booking[]>;
  getTodaysBookings(centerId: number): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: number, status: string): Promise<void>;
  
  // Parts Verification methods
  getPartsVerificationByBookingId(bookingId: number): Promise<PartsVerification[]>;
  createPartsVerification(verification: InsertPartsVerification): Promise<PartsVerification>;
  verifyPart(id: number): Promise<void>;
  
  // Loyalty Points methods
  getLoyaltyPointsByUserId(userId: string): Promise<LoyaltyPoints | undefined>;
  updateLoyaltyPoints(userId: string, points: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Vehicle methods
  async getVehicle(id: number): Promise<Vehicle | undefined> {
    const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.id, id));
    return vehicle || undefined;
  }

  async getVehiclesByUserId(userId: string): Promise<Vehicle[]> {
    return await db.select().from(vehicles).where(eq(vehicles.userId, userId));
  }

  async createVehicle(vehicle: InsertVehicle): Promise<Vehicle> {
    const [newVehicle] = await db.insert(vehicles).values(vehicle).returning();
    return newVehicle;
  }

  // Health Metrics methods
  async getLatestHealthMetrics(vehicleId: number): Promise<HealthMetrics | undefined> {
    const [metrics] = await db
      .select()
      .from(healthMetrics)
      .where(eq(healthMetrics.vehicleId, vehicleId))
      .orderBy(desc(healthMetrics.timestamp))
      .limit(1);
    return metrics || undefined;
  }

  async createHealthMetrics(metrics: InsertHealthMetrics): Promise<HealthMetrics> {
    const [newMetrics] = await db.insert(healthMetrics).values(metrics).returning();
    return newMetrics;
  }

  // Alert methods
  async getAlertsByVehicleId(vehicleId: number): Promise<Alert[]> {
    return await db
      .select()
      .from(alerts)
      .where(eq(alerts.vehicleId, vehicleId))
      .orderBy(desc(alerts.createdAt));
  }

  async createAlert(alert: InsertAlert): Promise<Alert> {
    const [newAlert] = await db.insert(alerts).values(alert).returning();
    return newAlert;
  }

  async markAlertAsRead(id: number): Promise<void> {
    await db.update(alerts).set({ isRead: true }).where(eq(alerts.id, id));
  }

  // Service Center methods
  async getAllServiceCenters(): Promise<ServiceCenter[]> {
    return await db.select().from(serviceCenters);
  }

  async getServiceCenter(id: number): Promise<ServiceCenter | undefined> {
    const [center] = await db.select().from(serviceCenters).where(eq(serviceCenters.id, id));
    return center || undefined;
  }

  async createServiceCenter(center: InsertServiceCenter): Promise<ServiceCenter> {
    const [newCenter] = await db.insert(serviceCenters).values(center).returning();
    return newCenter;
  }

  // Booking methods
  async getBooking(id: number): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking || undefined;
  }

  async getBookingsByUserId(userId: string): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.userId, userId))
      .orderBy(desc(bookings.createdAt));
  }

  async getBookingsByServiceCenterId(centerId: number): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(eq(bookings.serviceCenterId, centerId))
      .orderBy(desc(bookings.bookingDate));
  }

  async getTodaysBookings(centerId: number): Promise<Booking[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return await db
      .select()
      .from(bookings)
      .where(
        and(
          eq(bookings.serviceCenterId, centerId),
        )
      )
      .orderBy(bookings.bookingDate);
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [newBooking] = await db.insert(bookings).values(booking).returning();
    return newBooking;
  }

  async updateBookingStatus(id: number, status: string): Promise<void> {
    await db.update(bookings).set({ status, updatedAt: new Date() }).where(eq(bookings.id, id));
  }

  // Parts Verification methods
  async getPartsVerificationByBookingId(bookingId: number): Promise<PartsVerification[]> {
    return await db
      .select()
      .from(partsVerification)
      .where(eq(partsVerification.bookingId, bookingId));
  }

  async createPartsVerification(verification: InsertPartsVerification): Promise<PartsVerification> {
    const [newVerification] = await db.insert(partsVerification).values(verification).returning();
    return newVerification;
  }

  async verifyPart(id: number): Promise<void> {
    await db
      .update(partsVerification)
      .set({ isVerified: true, verifiedAt: new Date() })
      .where(eq(partsVerification.id, id));
  }

  // Loyalty Points methods
  async getLoyaltyPointsByUserId(userId: string): Promise<LoyaltyPoints | undefined> {
    const [points] = await db.select().from(loyaltyPoints).where(eq(loyaltyPoints.userId, userId));
    return points || undefined;
  }

  async updateLoyaltyPoints(userId: string, points: number): Promise<void> {
    const existing = await this.getLoyaltyPointsByUserId(userId);
    if (existing) {
      await db
        .update(loyaltyPoints)
        .set({ points, lastUpdated: new Date() })
        .where(eq(loyaltyPoints.userId, userId));
    } else {
      await db.insert(loyaltyPoints).values({ userId, points });
    }
  }
}

export const storage = new DatabaseStorage();

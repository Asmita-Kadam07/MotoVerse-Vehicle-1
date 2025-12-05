import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertVehicleSchema,
  insertHealthMetricsSchema,
  insertAlertSchema,
  insertServiceCenterSchema,
  insertBookingSchema,
  insertPartsVerificationSchema
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Vehicle routes
  app.get("/api/vehicles/user/:userId", async (req, res) => {
    try {
      const vehicles = await storage.getVehiclesByUserId(req.params.userId);
      res.json(vehicles);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vehicles" });
    }
  });

  app.get("/api/vehicles/:id", async (req, res) => {
    try {
      const vehicle = await storage.getVehicle(parseInt(req.params.id));
      if (!vehicle) {
        return res.status(404).json({ error: "Vehicle not found" });
      }
      res.json(vehicle);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch vehicle" });
    }
  });

  app.post("/api/vehicles", async (req, res) => {
    try {
      const validatedData = insertVehicleSchema.parse(req.body);
      const vehicle = await storage.createVehicle(validatedData);
      res.status(201).json(vehicle);
    } catch (error) {
      res.status(400).json({ error: "Invalid vehicle data" });
    }
  });

  // Health Metrics routes
  app.get("/api/health-metrics/:vehicleId/latest", async (req, res) => {
    try {
      const metrics = await storage.getLatestHealthMetrics(parseInt(req.params.vehicleId));
      if (!metrics) {
        return res.status(404).json({ error: "No health metrics found" });
      }
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch health metrics" });
    }
  });

  app.post("/api/health-metrics", async (req, res) => {
    try {
      const validatedData = insertHealthMetricsSchema.parse(req.body);
      const metrics = await storage.createHealthMetrics(validatedData);
      res.status(201).json(metrics);
    } catch (error) {
      res.status(400).json({ error: "Invalid health metrics data" });
    }
  });

  // Alert routes
  app.get("/api/alerts/vehicle/:vehicleId", async (req, res) => {
    try {
      const alerts = await storage.getAlertsByVehicleId(parseInt(req.params.vehicleId));
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  app.post("/api/alerts", async (req, res) => {
    try {
      const validatedData = insertAlertSchema.parse(req.body);
      const alert = await storage.createAlert(validatedData);
      res.status(201).json(alert);
    } catch (error) {
      res.status(400).json({ error: "Invalid alert data" });
    }
  });

  app.patch("/api/alerts/:id/read", async (req, res) => {
    try {
      await storage.markAlertAsRead(parseInt(req.params.id));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to mark alert as read" });
    }
  });

  // Service Center routes
  app.get("/api/service-centers", async (req, res) => {
    try {
      const centers = await storage.getAllServiceCenters();
      res.json(centers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch service centers" });
    }
  });

  app.get("/api/service-centers/:id", async (req, res) => {
    try {
      const center = await storage.getServiceCenter(parseInt(req.params.id));
      if (!center) {
        return res.status(404).json({ error: "Service center not found" });
      }
      res.json(center);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch service center" });
    }
  });

  app.post("/api/service-centers", async (req, res) => {
    try {
      const validatedData = insertServiceCenterSchema.parse(req.body);
      const center = await storage.createServiceCenter(validatedData);
      res.status(201).json(center);
    } catch (error) {
      res.status(400).json({ error: "Invalid service center data" });
    }
  });

  // Booking routes
  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBooking(parseInt(req.params.id));
      if (!booking) {
        return res.status(404).json({ error: "Booking not found" });
      }
      res.json(booking);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch booking" });
    }
  });

  app.get("/api/bookings/user/:userId", async (req, res) => {
    try {
      const bookings = await storage.getBookingsByUserId(req.params.userId);
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.get("/api/bookings/service-center/:centerId", async (req, res) => {
    try {
      const bookings = await storage.getBookingsByServiceCenterId(parseInt(req.params.centerId));
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.get("/api/bookings/service-center/:centerId/today", async (req, res) => {
    try {
      const bookings = await storage.getTodaysBookings(parseInt(req.params.centerId));
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch today's bookings" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      
      // Generate job card number
      const jobCardNumber = `JC-${String(booking.id).padStart(4, '0')}`;
      await storage.updateBookingStatus(booking.id, "confirmed");
      
      res.status(201).json({ ...booking, jobCardNumber, status: "confirmed" });
    } catch (error) {
      res.status(400).json({ error: "Invalid booking data" });
    }
  });

  app.patch("/api/bookings/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      await storage.updateBookingStatus(parseInt(req.params.id), status);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update booking status" });
    }
  });

  // Parts Verification routes
  app.get("/api/parts-verification/booking/:bookingId", async (req, res) => {
    try {
      const parts = await storage.getPartsVerificationByBookingId(parseInt(req.params.bookingId));
      res.json(parts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch parts verification" });
    }
  });

  app.post("/api/parts-verification", async (req, res) => {
    try {
      const validatedData = insertPartsVerificationSchema.parse(req.body);
      const verification = await storage.createPartsVerification(validatedData);
      res.status(201).json(verification);
    } catch (error) {
      res.status(400).json({ error: "Invalid parts verification data" });
    }
  });

  app.patch("/api/parts-verification/:id/verify", async (req, res) => {
    try {
      await storage.verifyPart(parseInt(req.params.id));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to verify part" });
    }
  });

  // Loyalty Points routes
  app.get("/api/loyalty-points/user/:userId", async (req, res) => {
    try {
      const points = await storage.getLoyaltyPointsByUserId(req.params.userId);
      res.json(points || { userId: req.params.userId, points: 0 });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch loyalty points" });
    }
  });

  app.post("/api/loyalty-points/user/:userId", async (req, res) => {
    try {
      const { points } = req.body;
      if (typeof points !== 'number') {
        return res.status(400).json({ error: "Points must be a number" });
      }
      await storage.updateLoyaltyPoints(req.params.userId, points);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update loyalty points" });
    }
  });

  // Seed data endpoint (for development/testing)
  app.post("/api/seed", async (req, res) => {
    try {
      // Create demo user
      const demoUser = await storage.createUser({
        username: "demo_rider",
        password: "demo123",
        email: "suresh@example.com",
        name: "Suresh K.",
        phone: "+91 98765 43210",
        role: "rider"
      });

      // Create demo vehicle
      const demoVehicle = await storage.createVehicle({
        userId: demoUser.id,
        model: "Hero Xtreme 160R",
        registrationNumber: "KA03 AB 2244",
        yearOfManufacture: 2023,
        odoMeterReading: 2850
      });

      // Create health metrics
      await storage.createHealthMetrics({
        vehicleId: demoVehicle.id,
        engineTemp: 92,
        brakeWear: 70,
        batteryStatus: 85,
        coolantLevel: 65,
        overallHealth: 98
      });

      // Create alert
      await storage.createAlert({
        vehicleId: demoVehicle.id,
        type: "warning",
        title: "Coolant performance dropping",
        description: "Predicted service needed in 3-5 days based on recent ride analytics.",
        severity: "medium",
        isRead: false
      });

      // Create service centers
      const rtNagar = await storage.createServiceCenter({
        name: "MotoVerse Certified - RT Nagar",
        location: "RT Nagar Main Center",
        distance: "2.4",
        rating: "4.8",
        isVerified: true,
        availableSlots: 12
      });

      await storage.createServiceCenter({
        name: "MotoVerse Certified - Jayanagar",
        location: "Jayanagar Service Hub",
        distance: "5.1",
        rating: "4.6",
        isVerified: true,
        availableSlots: 10
      });

      // Initialize loyalty points
      await storage.updateLoyaltyPoints(demoUser.id, 2450);

      res.json({ 
        success: true, 
        message: "Demo data seeded successfully",
        demoUser: { id: demoUser.id, username: demoUser.username },
        demoVehicle: { id: demoVehicle.id, registrationNumber: demoVehicle.registrationNumber }
      });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to seed data", details: error.message });
    }
  });

  return httpServer;
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Demo user ID from seed data
const DEMO_USER_ID = "fe9d689a-5a56-40ba-bf0a-c9b544b7524b";
const DEMO_VEHICLE_ID = 1;

// API Base URL
const API_BASE = "/api";

// Fetch helpers
async function fetchJSON(url: string, options?: RequestInit) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }
  return response.json();
}

// Vehicle Hooks
export function useVehicles(userId: string = DEMO_USER_ID) {
  return useQuery({
    queryKey: ["vehicles", userId],
    queryFn: () => fetchJSON(`${API_BASE}/vehicles/user/${userId}`),
  });
}

export function useVehicle(vehicleId: number) {
  return useQuery({
    queryKey: ["vehicle", vehicleId],
    queryFn: () => fetchJSON(`${API_BASE}/vehicles/${vehicleId}`),
  });
}

// Health Metrics Hooks
export function useLatestHealthMetrics(vehicleId: number = DEMO_VEHICLE_ID) {
  return useQuery({
    queryKey: ["healthMetrics", vehicleId],
    queryFn: () => fetchJSON(`${API_BASE}/health-metrics/${vehicleId}/latest`),
  });
}

// Alert Hooks
export function useAlerts(vehicleId: number = DEMO_VEHICLE_ID) {
  return useQuery({
    queryKey: ["alerts", vehicleId],
    queryFn: () => fetchJSON(`${API_BASE}/alerts/vehicle/${vehicleId}`),
  });
}

// Service Center Hooks
export function useServiceCenters() {
  return useQuery({
    queryKey: ["serviceCenters"],
    queryFn: () => fetchJSON(`${API_BASE}/service-centers`),
  });
}

// Booking Hooks
export function useBookings(userId: string = DEMO_USER_ID) {
  return useQuery({
    queryKey: ["bookings", userId],
    queryFn: () => fetchJSON(`${API_BASE}/bookings/user/${userId}`),
  });
}

export function useTodaysBookings(centerId: number) {
  return useQuery({
    queryKey: ["todaysBookings", centerId],
    queryFn: () => fetchJSON(`${API_BASE}/bookings/service-center/${centerId}/today`),
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (booking: any) => 
      fetchJSON(`${API_BASE}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
}

// Loyalty Points Hooks
export function useLoyaltyPoints(userId: string = DEMO_USER_ID) {
  return useQuery({
    queryKey: ["loyaltyPoints", userId],
    queryFn: () => fetchJSON(`${API_BASE}/loyalty-points/user/${userId}`),
  });
}

// Parts Verification Hooks
export function usePartsVerification(bookingId: number) {
  return useQuery({
    queryKey: ["partsVerification", bookingId],
    queryFn: () => fetchJSON(`${API_BASE}/parts-verification/booking/${bookingId}`),
  });
}

import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ChevronLeft, Clock, MapPin, CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import stockImage from "@assets/stock_images/mechanic_working_on__783cdcf5.jpg";
import { useServiceCenters, useCreateBooking, useVehicles } from "@/hooks/use-api";

const DEMO_USER_ID = "fe9d689a-5a56-40ba-bf0a-c9b544b7524b";

export default function Booking() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedCenterId, setSelectedCenterId] = useState<number>(1);
  const [bookingId, setBookingId] = useState<string>("");

  const { data: serviceCenters } = useServiceCenters();
  const { data: vehicles } = useVehicles();
  const createBooking = useCreateBooking();

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM"
  ];

  const handleConfirm = async () => {
    if (!date || !selectedTime || !vehicles?.[0]) return;

    try {
      const bookingData = {
        userId: DEMO_USER_ID,
        vehicleId: vehicles[0].id,
        serviceCenterId: selectedCenterId,
        bookingDate: date.toISOString(),
        timeSlot: selectedTime,
        serviceType: "Coolant Check & Top-up",
        estimatedCost: 450,
      };

      const result = await createBooking.mutateAsync(bookingData);
      setBookingId(`#MV-${String(result.id).padStart(4, '0')}`);
      setStep(3);
    } catch (error) {
      console.error("Failed to create booking:", error);
    }
  };

  const selectedCenter = serviceCenters?.find((c: any) => c.id === selectedCenterId);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20 light-mode-container">
      {/* Header */}
      <header className="bg-white p-4 sticky top-0 z-10 border-b flex items-center gap-4 shadow-sm">
        <Link href="/">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold">
            {step === 1 ? "Select Service Center" : step === 2 ? "Choose Slot" : "Booking Confirmed"}
        </h1>
      </header>

      <main className="p-4 max-w-md mx-auto space-y-6">
        
        {step === 1 && serviceCenters && (
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
            >
                <Card className="border-2 border-primary/10 overflow-hidden">
                    <div className="h-32 bg-gray-200 relative">
                         <img src={stockImage} className="w-full h-full object-cover" alt="Workshop" />
                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                            <h3 className="text-white font-bold">{serviceCenters[0]?.name || "Service Center"}</h3>
                         </div>
                    </div>
                    <CardContent className="pt-4">
                        <RadioGroup value={selectedCenterId.toString()} onValueChange={(val) => setSelectedCenterId(parseInt(val))}>
                            {serviceCenters.map((center: any) => (
                              <div key={center.id} className={cn(
                                "flex items-start space-x-2 p-3 rounded-lg border mt-2",
                                selectedCenterId === center.id ? "border-primary/20 bg-primary/5" : "border-gray-200 hover:bg-gray-50"
                              )}>
                                <RadioGroupItem value={center.id.toString()} id={`center-${center.id}`} />
                                <Label htmlFor={`center-${center.id}`} className="flex-1 cursor-pointer">
                                    <div className="font-semibold">{center.name}</div>
                                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                                        <MapPin className="w-3 h-3" /> {center.distance} km away • {center.rating} ★
                                    </div>
                                    {center.isVerified && (
                                      <div className="mt-2 text-xs text-green-600 flex items-center gap-1 bg-green-100 w-fit px-2 py-0.5 rounded-full">
                                          <ShieldCheck className="w-3 h-3" /> Genuine Parts Verified
                                      </div>
                                    )}
                                </Label>
                              </div>
                            ))}
                        </RadioGroup>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" onClick={() => setStep(2)}>Next: Choose Time</Button>
                    </CardFooter>
                </Card>
            </motion.div>
        )}

        {step === 2 && (
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
            >
                {/* Calendar Strip */}
                <div className="bg-white p-4 rounded-xl shadow-sm border">
                    <h3 className="text-sm font-medium mb-3 text-gray-500 uppercase tracking-wider">Select Date</h3>
                    <div className="flex overflow-x-auto gap-2 pb-2 no-scrollbar">
                        {[0,1,2,3,4].map((offset) => {
                            const d = new Date();
                            d.setDate(d.getDate() + offset);
                            const isSelected = date?.getDate() === d.getDate();
                            return (
                                <button 
                                    key={offset}
                                    onClick={() => setDate(d)}
                                    className={cn(
                                        "flex flex-col items-center justify-center min-w-[60px] h-20 rounded-lg border transition-all",
                                        isSelected 
                                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/30" 
                                            : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                                    )}
                                >
                                    <span className="text-xs font-medium">{format(d, 'EEE')}</span>
                                    <span className="text-xl font-bold">{format(d, 'd')}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Time Slots */}
                <div className="bg-white p-4 rounded-xl shadow-sm border">
                    <h3 className="text-sm font-medium mb-3 text-gray-500 uppercase tracking-wider">Available Slots</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {timeSlots.map((time) => (
                            <button
                                key={time}
                                onClick={() => setSelectedTime(time)}
                                className={cn(
                                    "py-2 px-1 text-sm font-medium rounded-md border transition-all",
                                    selectedTime === time
                                        ? "bg-primary text-white border-primary shadow-md"
                                        : "bg-white border-gray-200 text-gray-700 hover:border-primary/50"
                                )}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                    <div className="mt-4 flex items-center text-xs text-gray-500 gap-2">
                        <Clock className="w-4 h-4" />
                        <span>Est. Duration: 45 mins</span>
                    </div>
                </div>

                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
                     <div className="max-w-md mx-auto flex justify-between items-center mb-4">
                         <div>
                             <p className="text-xs text-gray-500">Total Estimate</p>
                             <p className="text-lg font-bold">₹450</p>
                         </div>
                         <Button 
                            size="lg" 
                            className="px-8" 
                            disabled={!selectedTime || createBooking.isPending}
                            onClick={handleConfirm}
                         >
                            {createBooking.isPending ? "Booking..." : "Confirm Booking"}
                         </Button>
                     </div>
                </div>
            </motion.div>
        )}

        {step === 3 && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center space-y-6"
            >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h2>
                <p className="text-gray-500 max-w-[250px]">
                    Your appointment at <span className="font-semibold text-gray-900">{selectedCenter?.name || "MotoVerse Center"}</span> is set for <span className="font-semibold text-gray-900">{selectedTime}, {date ? format(date, 'MMM d') : ''}</span>.
                </p>
                
                <Card className="w-full border-dashed border-2 border-gray-200 bg-gray-50/50">
                    <CardContent className="p-4 space-y-2 text-sm text-left">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Service ID</span>
                            <span className="font-mono font-medium">{bookingId}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Advisor</span>
                            <span className="font-medium">Assigning...</span>
                        </div>
                    </CardContent>
                </Card>

                <Link href="/">
                    <Button className="w-full" variant="outline">Return to Dashboard</Button>
                </Link>
            </motion.div>
        )}

      </main>
    </div>
  );
}

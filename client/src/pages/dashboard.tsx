import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  Gauge as GaugeIcon, 
  Calendar, 
  History, 
  Award, 
  Bell, 
  Settings, 
  ChevronRight, 
  AlertTriangle,
  Fuel,
  ShieldCheck
} from "lucide-react";
import { Gauge } from "@/components/ui/gauge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import bikeImage from "@assets/generated_images/futuristic_red_and_black_motorcycle_side_profile_in_a_dark_showroom_with_neon_accents.png";
import { useLatestHealthMetrics, useAlerts, useLoyaltyPoints, useVehicles } from "@/hooks/use-api";

export default function Dashboard() {
  const { data: vehicles } = useVehicles();
  const vehicle = vehicles?.[0];
  const { data: healthMetrics } = useLatestHealthMetrics(vehicle?.id);
  const { data: alerts } = useAlerts(vehicle?.id);
  const { data: loyaltyData } = useLoyaltyPoints();

  const activeAlert = alerts?.find((a: any) => !a.isRead);
  const engineTemp = healthMetrics?.engineTemp || 0;
  const brakeWear = healthMetrics?.brakeWear || 0;
  const batteryStatus = healthMetrics?.batteryStatus || 0;
  const overallHealth = healthMetrics?.overallHealth || 0;
  const loyaltyPoints = loyaltyData?.points || 0;

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Header */}
      <header className="p-6 flex justify-between items-center sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"/>
             </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide uppercase">MotoVerse</h1>
            <p className="text-xs text-muted-foreground">Command Center</p>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="p-6 space-y-8">
        {/* Gauges Section */}
        <section className="grid grid-cols-3 gap-4">
          <Gauge value={engineTemp} label="Engine Temp" unit="°C" color="hsl(var(--primary))" />
          <Gauge value={brakeWear} label="Brake Wear" unit="%" color="#f59e0b" />
          <Gauge value={batteryStatus} label="Battery" unit="%" color="#10b981" />
        </section>

        {/* Vehicle Hero Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="overflow-hidden border-none bg-gradient-to-br from-card to-card/50 shadow-2xl">
            <CardContent className="p-0 relative h-64 flex items-center justify-center bg-black/40">
              <img 
                src={bikeImage} 
                alt="Vehicle Profile" 
                className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              <div className="relative z-10 w-full h-full p-6 flex flex-col justify-end">
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{vehicle?.model || "Loading..."}</h2>
                    <p className="text-sm text-gray-300">{vehicle?.registrationNumber || "..."}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                     <span className="text-xs font-medium text-white">Health: {overallHealth}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Alert Section */}
        {activeAlert && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-l-4 border-l-yellow-500 bg-yellow-500/10">
              <CardContent className="p-4 flex items-start gap-4">
                <div className="p-2 bg-yellow-500/20 rounded-full shrink-0">
                  <AlertTriangle className="w-6 h-6 text-yellow-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-yellow-500">{activeAlert.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{activeAlert.description}</p>
                  <Link href="/booking">
                    <Button size="sm" className="mt-3 bg-yellow-500 text-black hover:bg-yellow-400 font-semibold w-full sm:w-auto">
                      Book Check-up
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Service & Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Next Service */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Service</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl font-bold">1,500 km</span>
                <span className="text-xs bg-secondary px-2 py-1 rounded text-muted-foreground">or 45 days</span>
              </div>
              <Progress value={65} className="h-2" />
              <div className="mt-4 flex justify-between items-center">
                 <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full bg-muted border border-background flex items-center justify-center text-[10px]">
                            <ShieldCheck className="w-3 h-3" />
                        </div>
                    ))}
                 </div>
                 <Link href="/history">
                    <button className="text-xs text-primary hover:underline flex items-center">
                      History <ChevronRight className="w-3 h-3 ml-1" />
                    </button>
                 </Link>
              </div>
            </CardContent>
          </Card>

          {/* Fuel & Rewards */}
          <Card>
             <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Fuel Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Fuel className="w-8 h-8 text-primary" />
                    <div>
                        <span className="text-2xl font-bold">65</span>
                        <span className="text-sm text-muted-foreground ml-1">km/l</span>
                    </div>
                  </div>
                  <div className="text-right">
                     <div className="text-xs text-muted-foreground">Saved</div>
                     <div className="font-mono text-green-500">₹250</div>
                  </div>
               </div>
               <div className="mt-4 p-2 bg-secondary/50 rounded-lg flex justify-between items-center">
                  <span className="text-xs font-medium">Loyalty Points</span>
                  <span className="text-sm font-bold text-primary">{loyaltyPoints.toLocaleString()}</span>
               </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border p-4 flex justify-around items-center z-50 pb-safe">
        <Link href="/" className="flex flex-col items-center gap-1 text-primary">
          <GaugeIcon className="w-6 h-6" />
          <span className="text-[10px] font-medium">Status</span>
        </Link>
        <Link href="/booking" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
          <Calendar className="w-6 h-6" />
          <span className="text-[10px] font-medium">Bookings</span>
        </Link>
        <div className="w-12 h-12 -mt-8 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 border-4 border-background">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
        </div>
        <Link href="/history" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
          <History className="w-6 h-6" />
          <span className="text-[10px] font-medium">History</span>
        </Link>
        <Link href="/rewards" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
          <Award className="w-6 h-6" />
          <span className="text-[10px] font-medium">Rewards</span>
        </Link>
      </nav>
    </div>
  );
}

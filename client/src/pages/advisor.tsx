import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  MoreHorizontal,
  Wrench,
  User
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTodaysBookings } from "@/hooks/use-api";

export default function AdvisorConsole() {
  const { data: bookings } = useTodaysBookings(1); // RT Nagar center
  
  const confirmedBookings = bookings?.filter((b: any) => b.status === "confirmed") || [];
  const inServiceBookings = bookings?.filter((b: any) => b.status === "in_service") || [];
  const completedBookings = bookings?.filter((b: any) => b.status === "completed") || [];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 light-mode-container font-sans">
      {/* Top Bar */}
      <header className="bg-white border-b sticky top-0 z-10 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
             <Wrench className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">MotoVerse <span className="text-gray-400 font-normal">| Advisor Console</span></h1>
            <p className="text-xs text-gray-500">RT Nagar Main Center</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="relative">
             <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
             <Input placeholder="Search vehicle or booking ID..." className="pl-8 w-64 h-9 bg-gray-50" />
           </div>
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
             </div>
             <div className="text-sm text-right hidden md:block">
                <div className="font-medium">Rajesh K.</div>
                <div className="text-xs text-gray-500">Service Advisor</div>
             </div>
           </div>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           <Card>
             <CardHeader className="pb-2">
               <CardTitle className="text-sm font-medium text-gray-500">Today's Bookings</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="text-2xl font-bold">{bookings?.length || 0}</div>
               <p className="text-xs text-green-600 flex items-center mt-1">
                 <CheckCircle2 className="w-3 h-3 mr-1" /> {confirmedBookings.length} confirmed
               </p>
             </CardContent>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardTitle className="text-sm font-medium text-gray-500">In Service</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="text-2xl font-bold">{inServiceBookings.length}</div>
               <p className="text-xs text-gray-500 mt-1">
                 Capacity: 12 vehicles
               </p>
             </CardContent>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardTitle className="text-sm font-medium text-gray-500">Completed</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="text-2xl font-bold text-green-600">{completedBookings.length}</div>
               <p className="text-xs text-gray-500 mt-1">
                 Ready for pickup
               </p>
             </CardContent>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardTitle className="text-sm font-medium text-gray-500">Parts Verified</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="text-2xl font-bold text-green-600">98%</div>
               <p className="text-xs text-gray-500 mt-1">
                 All parts genuine
               </p>
             </CardContent>
           </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="bookings" className="w-full">
          <div className="flex justify-between items-center mb-4">
             <TabsList>
                <TabsTrigger value="bookings">Bookings</TabsTrigger>
                <TabsTrigger value="in-service">In Service ({inServiceBookings.length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({completedBookings.length})</TabsTrigger>
             </TabsList>
             <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" /> Filter View
             </Button>
          </div>

          <TabsContent value="bookings" className="mt-0">
             <Card>
                <Table>
                   <TableHeader>
                      <TableRow>
                         <TableHead>Time</TableHead>
                         <TableHead>Vehicle Details</TableHead>
                         <TableHead>Service Type</TableHead>
                         <TableHead>Status</TableHead>
                         <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                   </TableHeader>
                   <TableBody>
                      {confirmedBookings.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                            No bookings yet. Create a booking from the dashboard.
                          </TableCell>
                        </TableRow>
                      ) : (
                        confirmedBookings.map((booking: any) => (
                          <TableRow key={booking.id}>
                             <TableCell className="font-medium">{booking.timeSlot}</TableCell>
                             <TableCell>
                                <div className="font-medium">Vehicle #{booking.vehicleId}</div>
                                <div className="text-xs text-gray-500">Booking #{booking.id}</div>
                             </TableCell>
                             <TableCell>{booking.serviceType}</TableCell>
                             <TableCell>
                                <Badge variant="secondary" className="bg-green-100 text-green-700">
                                  {booking.status}
                                </Badge>
                             </TableCell>
                             <TableCell className="text-right">
                                <Button variant="ghost" size="icon">
                                   <MoreHorizontal className="w-4 h-4" />
                                </Button>
                             </TableCell>
                          </TableRow>
                        ))
                      )}
                   </TableBody>
                </Table>
             </Card>
          </TabsContent>

           <TabsContent value="in-service" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {inServiceBookings.length === 0 ? (
                   <Card className="col-span-full">
                     <CardContent className="text-center text-gray-500 py-12">
                       No vehicles currently in service
                     </CardContent>
                   </Card>
                 ) : (
                   inServiceBookings.map((booking: any, i: number) => (
                      <Card key={booking.id} className="overflow-hidden border-l-4 border-l-primary">
                         <CardHeader className="pb-2 bg-gray-50/50">
                            <div className="flex justify-between items-start">
                               <div>
                                  <CardTitle className="text-base">Vehicle #{booking.vehicleId}</CardTitle>
                                  <CardDescription>Booking #{booking.id}</CardDescription>
                               </div>
                               <Badge variant="outline" className="bg-white">Bay {i + 1}</Badge>
                            </div>
                         </CardHeader>
                         <CardContent className="pt-4">
                            <div className="space-y-3">
                               <div className="flex justify-between text-sm">
                                  <span className="text-gray-500">Technician</span>
                                  <span className="font-medium">{booking.technicianName || "Assigning..."}</span>
                               </div>
                               <div className="flex justify-between text-sm">
                                  <span className="text-gray-500">Job Card</span>
                                  <span className="font-mono">{booking.jobCardNumber}</span>
                               </div>
                               <Separator />
                               <div>
                                  <div className="text-xs font-medium mb-2 text-gray-500 uppercase">Service Type</div>
                                  <div className="text-sm bg-green-50 p-2 rounded border border-green-100">
                                     {booking.serviceType}
                                  </div>
                               </div>
                            </div>
                            <Button className="w-full mt-4" size="sm">View Diagnostics</Button>
                         </CardContent>
                      </Card>
                   ))
                 )}
              </div>
           </TabsContent>

           <TabsContent value="completed" className="mt-0">
             <Card>
                <Table>
                   <TableHeader>
                      <TableRow>
                         <TableHead>Time</TableHead>
                         <TableHead>Vehicle</TableHead>
                         <TableHead>Service</TableHead>
                         <TableHead>Amount</TableHead>
                         <TableHead>Action</TableHead>
                      </TableRow>
                   </TableHeader>
                   <TableBody>
                      {completedBookings.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                            No completed services yet
                          </TableCell>
                        </TableRow>
                      ) : (
                        completedBookings.map((booking: any) => (
                          <TableRow key={booking.id}>
                             <TableCell>{booking.timeSlot}</TableCell>
                             <TableCell>Vehicle #{booking.vehicleId}</TableCell>
                             <TableCell>{booking.serviceType}</TableCell>
                             <TableCell>₹{booking.estimatedCost}</TableCell>
                             <TableCell>
                                <Button size="sm" variant="outline">Generate Certificate</Button>
                             </TableCell>
                          </TableRow>
                        ))
                      )}
                   </TableBody>
                </Table>
             </Card>
           </TabsContent>
        </Tabs>

      </main>
    </div>
  );
}

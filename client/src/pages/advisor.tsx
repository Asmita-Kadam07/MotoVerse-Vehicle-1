import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  MoreHorizontal,
  Wrench,
  User,
  Calendar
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

export default function AdvisorConsole() {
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
               <div className="text-2xl font-bold">24</div>
               <p className="text-xs text-green-600 flex items-center mt-1">
                 <CheckCircle2 className="w-3 h-3 mr-1" /> +12% vs yesterday
               </p>
             </CardContent>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardTitle className="text-sm font-medium text-gray-500">In Service</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="text-2xl font-bold">8</div>
               <p className="text-xs text-gray-500 mt-1">
                 Capacity: 12 vehicles
               </p>
             </CardContent>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardTitle className="text-sm font-medium text-gray-500">Critical Alerts</CardTitle>
             </CardHeader>
             <CardContent>
               <div className="text-2xl font-bold text-red-600">3</div>
               <p className="text-xs text-red-600 flex items-center mt-1">
                 <AlertCircle className="w-3 h-3 mr-1" /> Immediate attention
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
                 2 pending verification
               </p>
             </CardContent>
           </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="bookings" className="w-full">
          <div className="flex justify-between items-center mb-4">
             <TabsList>
                <TabsTrigger value="bookings">Bookings</TabsTrigger>
                <TabsTrigger value="in-service">In Service</TabsTrigger>
                <TabsTrigger value="completed">Ready for Pickup</TabsTrigger>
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
                         <TableHead>Customer</TableHead>
                         <TableHead>Service Type</TableHead>
                         <TableHead>Status</TableHead>
                         <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                   </TableHeader>
                   <TableBody>
                      {[
                        { time: "09:00 AM", vehicle: "Hero Xtreme 160R", plate: "KA03 AB 2244", customer: "Suresh K.", type: "General Service", status: "Checked In", color: "bg-green-100 text-green-700" },
                        { time: "09:30 AM", vehicle: "Hero Splendor+", plate: "KA05 MJ 9982", customer: "Rahul M.", type: "Oil Change", status: "Arriving Soon", color: "bg-blue-100 text-blue-700" },
                        { time: "10:00 AM", vehicle: "Hero Glamour", plate: "KA01 XY 3321", customer: "Priya S.", type: "Brake Inspection", status: "Pending", color: "bg-gray-100 text-gray-700" },
                        { time: "11:00 AM", vehicle: "Hero Pleasure+", plate: "KA04 CD 5566", customer: "Ankit R.", type: "Coolant Check", status: "Confirmed", color: "bg-yellow-100 text-yellow-700" },
                      ].map((booking, i) => (
                        <TableRow key={i}>
                           <TableCell className="font-medium">{booking.time}</TableCell>
                           <TableCell>
                              <div className="font-medium">{booking.vehicle}</div>
                              <div className="text-xs text-gray-500">{booking.plate}</div>
                           </TableCell>
                           <TableCell>{booking.customer}</TableCell>
                           <TableCell>{booking.type}</TableCell>
                           <TableCell>
                              <Badge variant="secondary" className={booking.color}>{booking.status}</Badge>
                           </TableCell>
                           <TableCell className="text-right">
                              <Button variant="ghost" size="icon">
                                 <MoreHorizontal className="w-4 h-4" />
                              </Button>
                           </TableCell>
                        </TableRow>
                      ))}
                   </TableBody>
                </Table>
             </Card>
          </TabsContent>

           <TabsContent value="in-service" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {[1,2,3].map((i) => (
                    <Card key={i} className="overflow-hidden border-l-4 border-l-primary">
                       <CardHeader className="pb-2 bg-gray-50/50">
                          <div className="flex justify-between items-start">
                             <div>
                                <CardTitle className="text-base">Hero Xpulse 200</CardTitle>
                                <CardDescription>KA02 JK 1122</CardDescription>
                             </div>
                             <Badge variant="outline" className="bg-white">Bay {i}</Badge>
                          </div>
                       </CardHeader>
                       <CardContent className="pt-4">
                          <div className="space-y-3">
                             <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Technician</span>
                                <span className="font-medium">Arun Kumar</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Job Card</span>
                                <span className="font-mono">#JC-9921</span>
                             </div>
                             <Separator />
                             <div>
                                <div className="text-xs font-medium mb-2 text-gray-500 uppercase">Part Verification</div>
                                <div className="space-y-2">
                                   <div className="flex items-center justify-between text-sm bg-green-50 p-2 rounded border border-green-100">
                                      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-600"/> Air Filter</span>
                                      <span className="text-xs font-mono text-green-700">VERIFIED</span>
                                   </div>
                                   <div className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded border border-gray-100">
                                      <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400"/> Brake Pads</span>
                                      <span className="text-xs font-mono text-gray-500">SCANNING...</span>
                                   </div>
                                </div>
                             </div>
                          </div>
                          <Button className="w-full mt-4" size="sm">View Diagnostics</Button>
                       </CardContent>
                    </Card>
                 ))}
              </div>
           </TabsContent>
        </Tabs>

      </main>
    </div>
  );
}

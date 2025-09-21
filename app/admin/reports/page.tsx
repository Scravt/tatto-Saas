"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, DollarSign, Users, Calendar, Download, FileText } from "lucide-react"
import {
  getArtists,
  getActiveArtists,
  mockAppointments,
  getThisWeekAppointments,
  getTotalRevenue,
  getArtistRevenue,
  getAppointmentsByArtist,
} from "@/lib/mock-data"
import { useState } from "react"

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState("this-month")

  const artists = getArtists()
  const activeArtists = getActiveArtists()
  const thisWeekAppointments = getThisWeekAppointments()
  const totalRevenue = getTotalRevenue()

  const completedAppointments = mockAppointments.filter((apt) => apt.status === "completed")
  const averageAppointmentValue = completedAppointments.length > 0 ? totalRevenue / completedAppointments.length : 0

  // Artist performance data
  const artistPerformance = artists
    .map((artist) => {
      const appointments = getAppointmentsByArtist(artist.id)
      const revenue = getArtistRevenue(artist.id)
      const completedCount = appointments.filter((apt) => apt.status === "completed").length

      return {
        artist,
        appointments: appointments.length,
        completed: completedCount,
        revenue,
        averageValue: completedCount > 0 ? revenue / completedCount : 0,
      }
    })
    .sort((a, b) => b.revenue - a.revenue)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground">Studio performance insights and metrics</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Sessions</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedAppointments.length}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Session Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${Math.round(averageAppointmentValue)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Artists</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeArtists.length}</div>
            <p className="text-xs text-muted-foreground">{artists.length - activeArtists.length} inactive</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Artist Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Artist Performance</CardTitle>
            <CardDescription>Revenue and appointment metrics by artist</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {artistPerformance.slice(0, 5).map((data, index) => (
                <div key={data.artist.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-xs font-medium">
                      {index + 1}
                    </div>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={data.artist.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {data.artist.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{data.artist.name}</p>
                      <p className="text-xs text-muted-foreground">{data.completed} completed sessions</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">${data.revenue.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">${Math.round(data.averageValue)} avg</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Studio Insights</CardTitle>
            <CardDescription>Key performance indicators and trends</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Booking Rate</span>
                <span className="text-sm text-muted-foreground">87%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "87%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Client Retention</span>
                <span className="text-sm text-muted-foreground">73%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "73%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Artist Utilization</span>
                <span className="text-sm text-muted-foreground">92%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "92%" }}></div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-3">Popular Services</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Traditional Tattoos</span>
                  <Badge variant="secondary">34%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Fine Line Work</span>
                  <Badge variant="secondary">28%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Realism</span>
                  <Badge variant="secondary">22%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Other</span>
                  <Badge variant="secondary">16%</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Available Reports</CardTitle>
          <CardDescription>Generate detailed reports for specific metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Button variant="outline" className="h-auto p-4 justify-start bg-transparent">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Revenue Report</p>
                  <p className="text-xs text-muted-foreground">Detailed financial breakdown</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 justify-start bg-transparent">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Artist Performance</p>
                  <p className="text-xs text-muted-foreground">Individual artist metrics</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 justify-start bg-transparent">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Booking Analysis</p>
                  <p className="text-xs text-muted-foreground">Appointment trends and patterns</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 justify-start bg-transparent">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Client Report</p>
                  <p className="text-xs text-muted-foreground">Customer demographics and behavior</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 justify-start bg-transparent">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Growth Analysis</p>
                  <p className="text-xs text-muted-foreground">Studio growth and trends</p>
                </div>
              </div>
            </Button>

            <Button variant="outline" className="h-auto p-4 justify-start bg-transparent">
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Financial Summary</p>
                  <p className="text-xs text-muted-foreground">Comprehensive financial overview</p>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

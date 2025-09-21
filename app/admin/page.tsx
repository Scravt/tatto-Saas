"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Calendar, DollarSign, TrendingUp, Clock, CheckCircle } from "lucide-react"
import {
  getArtists,
  getActiveArtists,
  mockAppointments,
  getThisWeekAppointments,
  getTotalRevenue,
  getUpcomingAppointments,
} from "@/lib/mock-data"

export default function AdminDashboard() {
  const artists = getArtists()
  const activeArtists = getActiveArtists()
  const thisWeekAppointments = getThisWeekAppointments()
  const totalRevenue = getTotalRevenue()
  const upcomingAppointments = getUpcomingAppointments().slice(0, 5)

  const completedThisWeek = thisWeekAppointments.filter((apt) => apt.status === "completed").length
  const scheduledThisWeek = thisWeekAppointments.filter((apt) => apt.status === "scheduled").length

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
        <p className="text-muted-foreground">Resumen de las operaciones de tu estudio de tatuajes</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Artistas</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{artists.length}</div>
            <p className="text-xs text-muted-foreground">{activeArtists.length} activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Esta Semana</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{thisWeekAppointments.length}</div>
            <p className="text-xs text-muted-foreground">
              {scheduledThisWeek} programadas, {completedThisWeek} completadas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">De citas completadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Crecimiento</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12%</div>
            <p className="text-xs text-muted-foreground">vs mes pasado</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Active Artists */}
        <Card>
          <CardHeader>
            <CardTitle>Artistas Activos</CardTitle>
            <CardDescription>Artistas actualmente activos en tu estudio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeArtists.map((artist) => (
              <div key={artist.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={artist.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {artist.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{artist.name}</p>
                    <p className="text-xs text-muted-foreground">{artist.specialties.slice(0, 2).join(", ")}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">${artist.hourlyRate}/hr</p>
                  <Badge variant="secondary" className="text-xs">
                    Activo
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>Próximas Citas</CardTitle>
            <CardDescription>Siguientes citas programadas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appointment) => {
              const artist = artists.find((a) => a.id === appointment.artistId)
              return (
                <div key={appointment.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{appointment.clientName}</p>
                      <p className="text-xs text-muted-foreground">con {artist?.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{appointment.date.toLocaleDateString()}</p>
                    <p className="text-xs text-muted-foreground">
                      {appointment.date.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
          <CardDescription>Últimas citas y actualizaciones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockAppointments
              .filter((apt) => apt.status === "completed")
              .slice(0, 5)
              .map((appointment) => {
                const artist = artists.find((a) => a.id === appointment.artistId)
                return (
                  <div key={appointment.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{appointment.clientName}</span> completó
                        <span className="font-medium"> {appointment.service}</span> con
                        <span className="font-medium"> {artist?.name}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {appointment.date.toLocaleDateString()} • ${appointment.price}
                      </p>
                    </div>
                  </div>
                )
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

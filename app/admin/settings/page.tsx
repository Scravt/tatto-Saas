"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Settings, DollarSign, Bell, Shield, Palette, Save } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    studioName: "InkFlow Studio",
    studioEmail: "contact@inkflow.com",
    studioPhone: "+1-555-0100",
    studioAddress: "123 Art Street, Creative District, CA 90210",
    commissionRate: 30,
    baseHourlyRate: 100,
    bookingBuffer: 30,
    maxAdvanceBooking: 90,
    emailNotifications: true,
    smsNotifications: false,
    autoConfirmBookings: false,
    requireDeposit: true,
    depositPercentage: 25,
    cancellationPolicy:
      "Cancellations must be made at least 24 hours in advance. Deposits are non-refundable for cancellations made less than 24 hours before the appointment.",
  })

  const handleSave = () => {
    // In a real app, this would save to the backend
    alert("Settings saved successfully!")
  }

  const updateSetting = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your studio's global configuration</p>
      </div>

      <div className="grid gap-6">
        {/* Studio Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              Studio Information
            </CardTitle>
            <CardDescription>Basic information about your tattoo studio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studioName">Studio Name</Label>
                <Input
                  id="studioName"
                  value={settings.studioName}
                  onChange={(e) => updateSetting("studioName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studioEmail">Contact Email</Label>
                <Input
                  id="studioEmail"
                  type="email"
                  value={settings.studioEmail}
                  onChange={(e) => updateSetting("studioEmail", e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studioPhone">Phone Number</Label>
                <Input
                  id="studioPhone"
                  value={settings.studioPhone}
                  onChange={(e) => updateSetting("studioPhone", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studioAddress">Address</Label>
                <Input
                  id="studioAddress"
                  value={settings.studioAddress}
                  onChange={(e) => updateSetting("studioAddress", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Financial Settings
            </CardTitle>
            <CardDescription>Configure pricing and commission structure</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="commissionRate">Commission Rate (%)</Label>
                <Input
                  id="commissionRate"
                  type="number"
                  value={settings.commissionRate}
                  onChange={(e) => updateSetting("commissionRate", Number.parseInt(e.target.value))}
                />
                <p className="text-xs text-muted-foreground">Percentage taken from artist earnings</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="baseHourlyRate">Base Hourly Rate ($)</Label>
                <Input
                  id="baseHourlyRate"
                  type="number"
                  value={settings.baseHourlyRate}
                  onChange={(e) => updateSetting("baseHourlyRate", Number.parseInt(e.target.value))}
                />
                <p className="text-xs text-muted-foreground">Minimum hourly rate for new artists</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="depositPercentage">Deposit Percentage (%)</Label>
                <Input
                  id="depositPercentage"
                  type="number"
                  value={settings.depositPercentage}
                  onChange={(e) => updateSetting("depositPercentage", Number.parseInt(e.target.value))}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="requireDeposit"
                  checked={settings.requireDeposit}
                  onCheckedChange={(checked) => updateSetting("requireDeposit", checked)}
                />
                <Label htmlFor="requireDeposit">Require Deposit</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Booking Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Booking Settings
            </CardTitle>
            <CardDescription>Configure appointment booking rules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="bookingBuffer">Booking Buffer (minutes)</Label>
                <Input
                  id="bookingBuffer"
                  type="number"
                  value={settings.bookingBuffer}
                  onChange={(e) => updateSetting("bookingBuffer", Number.parseInt(e.target.value))}
                />
                <p className="text-xs text-muted-foreground">Time between appointments for cleanup</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxAdvanceBooking">Max Advance Booking (days)</Label>
                <Input
                  id="maxAdvanceBooking"
                  type="number"
                  value={settings.maxAdvanceBooking}
                  onChange={(e) => updateSetting("maxAdvanceBooking", Number.parseInt(e.target.value))}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="autoConfirmBookings"
                checked={settings.autoConfirmBookings}
                onCheckedChange={(checked) => updateSetting("autoConfirmBookings", checked)}
              />
              <Label htmlFor="autoConfirmBookings">Auto-confirm bookings</Label>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>Configure notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="emailNotifications">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive email notifications for new bookings and updates
                </p>
              </div>
              <Switch
                id="emailNotifications"
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => updateSetting("emailNotifications", checked)}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="smsNotifications">SMS Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive text message notifications for urgent updates</p>
              </div>
              <Switch
                id="smsNotifications"
                checked={settings.smsNotifications}
                onCheckedChange={(checked) => updateSetting("smsNotifications", checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Policies */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Policies
            </CardTitle>
            <CardDescription>Studio policies and terms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cancellationPolicy">Cancellation Policy</Label>
              <Textarea
                id="cancellationPolicy"
                value={settings.cancellationPolicy}
                onChange={(e) => updateSetting("cancellationPolicy", e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} size="lg">
            <Save className="mr-2 h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  )
}

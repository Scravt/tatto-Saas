import type { User, Artist, Admin, Appointment, Design } from "./types"

// Mock Users (Admin and Artists)
export const mockUsers: User[] = [
  {
    id: "admin-1",
    name: "Sarah Johnson",
    email: "admin@inkflow.com",
    role: "admin",
    avatar: "/professional-woman-admin.jpg",
    createdAt: new Date("2024-01-15"),
  } as Admin,
  {
    id: "artist-1",
    name: "Marcus Rivera",
    email: "marcus@inkflow.com",
    role: "artist",
    specialties: ["Traditional", "Neo-Traditional", "Black & Grey"],
    hourlyRate: 150,
    isActive: true,
    bio: "Specializing in traditional and neo-traditional tattoos with over 8 years of experience.",
    avatar: "/tattoo-artist-man.jpg",
    createdAt: new Date("2024-02-01"),
  } as Artist,
  {
    id: "artist-2",
    name: "Luna Chen",
    email: "luna@inkflow.com",
    role: "artist",
    specialties: ["Minimalist", "Fine Line", "Watercolor"],
    hourlyRate: 120,
    isActive: true,
    bio: "Creating delicate and meaningful tattoos with a focus on fine line work and minimalist designs.",
    avatar: "/asian-woman-tattoo-artist.jpg",
    createdAt: new Date("2024-02-10"),
  } as Artist,
  {
    id: "artist-3",
    name: "Jake Thompson",
    email: "jake@inkflow.com",
    role: "artist",
    specialties: ["Realism", "Portrait", "Black & Grey"],
    hourlyRate: 180,
    isActive: true,
    bio: "Photorealistic portraits and detailed black & grey work are my passion.",
    avatar: "/bearded-tattoo-artist.jpg",
    createdAt: new Date("2024-01-20"),
  } as Artist,
  {
    id: "artist-4",
    name: "Maya Patel",
    email: "maya@inkflow.com",
    role: "artist",
    specialties: ["Geometric", "Mandala", "Dotwork"],
    hourlyRate: 140,
    isActive: false,
    bio: "Sacred geometry and intricate dotwork designs.",
    avatar: "/indian-woman-geometric-artist.jpg",
    createdAt: new Date("2024-03-01"),
  } as Artist,
]

// Mock Appointments
export const mockAppointments: Appointment[] = [
  {
    id: "apt-1",
    clientName: "Alex Rodriguez",
    clientEmail: "alex.r@email.com",
    clientPhone: "+1-555-0123",
    artistId: "artist-1",
    date: new Date("2024-12-20T10:00:00"),
    duration: 180,
    service: "Traditional Dragon Sleeve",
    price: 450,
    status: "scheduled",
    notes: "First session of a full sleeve. Client wants traditional Japanese dragon.",
    createdAt: new Date("2024-12-01"),
  },
  {
    id: "apt-2",
    clientName: "Emma Wilson",
    clientEmail: "emma.w@email.com",
    clientPhone: "+1-555-0124",
    artistId: "artist-2",
    date: new Date("2024-12-18T14:00:00"),
    duration: 120,
    service: "Fine Line Rose",
    price: 240,
    status: "completed",
    notes: "Small rose on wrist. Client very happy with result.",
    createdAt: new Date("2024-11-28"),
  },
  {
    id: "apt-3",
    clientName: "David Kim",
    clientEmail: "david.k@email.com",
    clientPhone: "+1-555-0125",
    artistId: "artist-3",
    date: new Date("2024-12-22T11:00:00"),
    duration: 240,
    service: "Portrait Tattoo",
    price: 720,
    status: "scheduled",
    notes: "Portrait of client's grandmother. Reference photos provided.",
    createdAt: new Date("2024-12-05"),
  },
  {
    id: "apt-4",
    clientName: "Sophie Martinez",
    clientEmail: "sophie.m@email.com",
    clientPhone: "+1-555-0126",
    artistId: "artist-1",
    date: new Date("2024-12-19T15:30:00"),
    duration: 90,
    service: "Traditional Anchor",
    price: 225,
    status: "in-progress",
    notes: "Touch-up session for existing tattoo.",
    createdAt: new Date("2024-12-10"),
  },
  {
    id: "apt-5",
    clientName: "Michael Brown",
    clientEmail: "michael.b@email.com",
    clientPhone: "+1-555-0127",
    artistId: "artist-2",
    date: new Date("2024-12-21T13:00:00"),
    duration: 150,
    service: "Minimalist Mountain Range",
    price: 300,
    status: "scheduled",
    notes: "Simple mountain silhouette on forearm.",
    createdAt: new Date("2024-12-08"),
  },
  {
    id: "apt-6",
    clientName: "Lisa Johnson",
    clientEmail: "lisa.j@email.com",
    clientPhone: "+1-555-0128",
    artistId: "artist-3",
    date: new Date("2024-12-15T09:00:00"),
    duration: 300,
    service: "Realistic Lion Portrait",
    price: 900,
    status: "completed",
    notes: "Large lion portrait on back. Excellent detail work.",
    createdAt: new Date("2024-11-20"),
  },
]

// Mock Designs
export const mockDesigns: Design[] = [
  {
    id: "design-1",
    title: "Traditional Dragon",
    description: "Japanese-style dragon with clouds and waves",
    imageUrl: "/traditional-japanese-dragon-tattoo-design.jpg",
    artistId: "artist-1",
    clientName: "Alex Rodriguez",
    tags: ["traditional", "dragon", "japanese", "sleeve"],
    createdAt: new Date("2024-11-25"),
    isPublic: true,
  },
  {
    id: "design-2",
    title: "Fine Line Rose",
    description: "Delicate single-line rose with minimal shading",
    imageUrl: "/fine-line-rose-tattoo-minimalist.jpg",
    artistId: "artist-2",
    clientName: "Emma Wilson",
    tags: ["fine-line", "rose", "minimalist", "floral"],
    createdAt: new Date("2024-11-20"),
    isPublic: true,
  },
  {
    id: "design-3",
    title: "Grandmother Portrait",
    description: "Realistic black and grey portrait",
    imageUrl: "/realistic-elderly-woman-portrait-tattoo.jpg",
    artistId: "artist-3",
    clientName: "David Kim",
    tags: ["portrait", "realism", "black-grey", "family"],
    createdAt: new Date("2024-12-01"),
    isPublic: false,
  },
  {
    id: "design-4",
    title: "Geometric Mandala",
    description: "Intricate mandala with sacred geometry elements",
    imageUrl: "/geometric-mandala-tattoo-design.jpg",
    artistId: "artist-4",
    tags: ["geometric", "mandala", "sacred-geometry", "dotwork"],
    createdAt: new Date("2024-10-15"),
    isPublic: true,
  },
  {
    id: "design-5",
    title: "Mountain Range Silhouette",
    description: "Simple mountain landscape in minimalist style",
    imageUrl: "/minimalist-mountain-range-tattoo.jpg",
    artistId: "artist-2",
    clientName: "Michael Brown",
    tags: ["minimalist", "landscape", "mountains", "nature"],
    createdAt: new Date("2024-12-05"),
    isPublic: true,
  },
  {
    id: "design-6",
    title: "Lion Portrait",
    description: "Photorealistic lion head with detailed mane",
    imageUrl: "/realistic-lion-portrait-tattoo.jpg",
    artistId: "artist-3",
    clientName: "Lisa Johnson",
    tags: ["realism", "lion", "animal", "portrait"],
    createdAt: new Date("2024-11-10"),
    isPublic: true,
  },
]

// Helper functions to get filtered data
export const getArtists = (): Artist[] => {
  return mockUsers.filter((user) => user.role === "artist") as Artist[]
}

export const getActiveArtists = (): Artist[] => {
  return getArtists().filter((artist) => artist.isActive)
}

export const getAppointmentsByArtist = (artistId: string): Appointment[] => {
  return mockAppointments.filter((apt) => apt.artistId === artistId)
}

export const getDesignsByArtist = (artistId: string): Design[] => {
  return mockDesigns.filter((design) => design.artistId === artistId)
}

export const getPublicDesigns = (): Design[] => {
  return mockDesigns.filter((design) => design.isPublic)
}

export const getUpcomingAppointments = (): Appointment[] => {
  const now = new Date()
  return mockAppointments
    .filter((apt) => apt.date > now && apt.status === "scheduled")
    .sort((a, b) => a.date.getTime() - b.date.getTime())
}

export const getThisWeekAppointments = (): Appointment[] => {
  const now = new Date()
  const weekStart = new Date(now.setDate(now.getDate() - now.getDay()))
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 6)

  return mockAppointments.filter((apt) => apt.date >= weekStart && apt.date <= weekEnd)
}

// Statistics helpers
export const getTotalRevenue = (): number => {
  return mockAppointments.filter((apt) => apt.status === "completed").reduce((total, apt) => total + apt.price, 0)
}

export const getArtistRevenue = (artistId: string): number => {
  return mockAppointments
    .filter((apt) => apt.artistId === artistId && apt.status === "completed")
    .reduce((total, apt) => total + apt.price, 0)
}

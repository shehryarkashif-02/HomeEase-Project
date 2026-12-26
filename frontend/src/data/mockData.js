// frontend/src/data/mockData.js
// Comprehensive mock dataset for HomeEase SaaS Platform

import maidImg from "../assets/images/service-maid.jpg";
import cookImg from "../assets/images/service-chef.jpg";
import driverImg from "../assets/images/service-driver.jpg";
import guardImg from "../assets/images/service-guard.jpg";

export const initialServices = [
  {
    id: 1,
    name: "House Cleaning & Maid",
    slug: "maid",
    category: "Cleaning",
    description: "Professional maids for daily home cleaning, laundry, dishwashing, and general maintenance.",
    hourlyRate: 1500,
    monthlyRate: 25000,
    rating: 4.9,
    reviewsCount: 342,
    image: maidImg,
    popular: true,
    features: ["Daily sweeping & mopping", "Laundry & ironing", "Kitchen deep cleaning", "Bathroom sanitation"]
  },
  {
    id: 2,
    name: "Home Chef & Cooking",
    slug: "cook",
    category: "Cooking",
    description: "Experienced chefs to prepare fresh, hygienic local, continental, and customized diet meals.",
    hourlyRate: 2500,
    monthlyRate: 40000,
    rating: 4.85,
    reviewsCount: 215,
    image: cookImg,
    popular: true,
    features: ["Custom meal planning", "Hygienic grocery handling", "Breakfast, Lunch & Dinner", "Party catering"]
  },
  {
    id: 3,
    name: "Personal & Family Driver",
    slug: "driver",
    category: "Drivers",
    description: "Verified, licensed drivers for daily office commutes, family school pickups, and outstation trips.",
    hourlyRate: 1800,
    monthlyRate: 35000,
    rating: 4.92,
    reviewsCount: 189,
    image: driverImg,
    popular: false,
    features: ["Valid driving license", "City route expertise", "School pickup & drop", "Vehicle maintenance check"]
  },
  {
    id: 4,
    name: "24/7 Security Guard",
    slug: "security-guard",
    category: "Security",
    description: "Trained and background-checked security personnel for home gatekeeping, surveillance, and safety.",
    hourlyRate: 2000,
    monthlyRate: 38000,
    rating: 4.95,
    reviewsCount: 140,
    image: guardImg,
    popular: false,
    features: ["CCTV surveillance oversight", "Visitor logging", "Night shifts available", "Emergency protocol trained"]
  }
];

export const initialProviders = [
  {
    id: 101,
    name: "Fatima Bibi",
    role: "employee",
    service: "House Cleaning & Maid",
    serviceSlug: "maid",
    rating: 4.9,
    reviewsCount: 84,
    experience: "6 Years",
    city: "Islamabad",
    locality: "F-7 & F-8",
    hourlyRate: 1500,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "Available",
    bio: "Punctual, energetic maid specializing in deep house cleaning and child assistance."
  },
  {
    id: 102,
    name: "Chef Tariq Mahmood",
    role: "employee",
    service: "Home Chef & Cooking",
    serviceSlug: "cook",
    rating: 4.95,
    reviewsCount: 112,
    experience: "10 Years",
    city: "Islamabad",
    locality: "G-11 & E-11",
    hourlyRate: 2500,
    avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "Available",
    bio: "Former restaurant chef offering authentic Desi, BBQ, and Chinese dishes for families."
  },
  {
    id: 103,
    name: "Muhammad Ali Raza",
    role: "employee",
    service: "Personal & Family Driver",
    serviceSlug: "driver",
    rating: 4.88,
    reviewsCount: 56,
    experience: "8 Years",
    city: "Rawalpindi",
    locality: "Bahria Town & DHA",
    hourlyRate: 1800,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "On Booking",
    bio: "Non-smoker, highly patient driver with zero traffic violations over 8 years."
  },
  {
    id: 104,
    name: "Subedar Jan Nisar",
    role: "employee",
    service: "24/7 Security Guard",
    serviceSlug: "security-guard",
    rating: 5.0,
    reviewsCount: 94,
    experience: "12 Years",
    city: "Islamabad",
    locality: "F-10 & F-11",
    hourlyRate: 2000,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "Available",
    bio: "Retired armed forces veteran with training in residential security and gate management."
  },
  {
    id: 105,
    name: "Saima Bibi",
    role: "employee",
    service: "House Cleaning & Maid",
    serviceSlug: "maid",
    rating: 4.92,
    reviewsCount: 68,
    experience: "5 Years",
    city: "Rawalpindi",
    locality: "Bahria Town Phase 4 & 7",
    hourlyRate: 1400,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "Available",
    bio: "Detail-oriented housekeeper experienced in deep kitchen cleaning, laundry, and ironing."
  },
  {
    id: 106,
    name: "Chef Nadia Kamal",
    role: "employee",
    service: "Home Chef & Cooking",
    serviceSlug: "cook",
    rating: 4.96,
    reviewsCount: 91,
    experience: "9 Years",
    city: "Rawalpindi",
    locality: "DHA Phase 2 & Chaklala",
    hourlyRate: 2400,
    avatar: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "Available",
    bio: "Specializes in healthy family meal prep, diabetic-friendly menus, and traditional Pakistani cuisine."
  },
  {
    id: 107,
    name: "Kamran Siddiqui",
    role: "employee",
    service: "Personal & Family Driver",
    serviceSlug: "driver",
    rating: 4.91,
    reviewsCount: 73,
    experience: "11 Years",
    city: "Islamabad",
    locality: "F-6, F-7 & E-7",
    hourlyRate: 1900,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "Available",
    bio: "Executive chauffeur skilled in automatic & luxury vehicles, airport transfers, and school runs."
  },
  {
    id: 108,
    name: "Havildar Imran Afridi",
    role: "employee",
    service: "24/7 Security Guard",
    serviceSlug: "security-guard",
    rating: 4.94,
    reviewsCount: 62,
    experience: "14 Years",
    city: "Rawalpindi",
    locality: "DHA Phase 1 & Bahria Town",
    hourlyRate: 2100,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=250&q=80",
    verifiedCNIC: true,
    status: "Available",
    bio: "Disciplined night-watch and residential gate specialist trained in CCTV monitoring and access control."
  }
];

export const initialHiredEmployees = [
  {
    id: 101,
    name: "Fatima Bibi",
    role: "House Maid & Cleaning",
    contractStatus: "Active Contract",
    contractEnd: "2026-12-18",
    availability: "Available",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80",
    phone: "0311-1234567"
  },
  {
    id: 102,
    name: "Chef Tariq Mahmood",
    role: "Home Chef & Cooking",
    contractStatus: "Active Contract",
    contractEnd: "2026-11-30",
    availability: "Currently Working",
    avatar: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=250&q=80",
    phone: "0322-9876543"
  },
  {
    id: 104,
    name: "Subedar Jan Nisar",
    role: "24/7 Security Guard",
    contractStatus: "Active Contract",
    contractEnd: "2027-01-15",
    availability: "Available",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
    phone: "0300-5554433"
  }
];

export const initialTasks = [
  {
    id: "TSK-1001",
    title: "Deep Clean Guest Bedroom & Prepare Sheets",
    description: "Clean and sanitize guest room, replace bedsheets with fresh blue sheets, dust blinds, and prepare the room for visitors.",
    employerId: "EMP-001",
    employerName: "Ahmed Ali",
    employeeId: 101,
    employeeName: "Fatima Bibi",
    employeeRole: "House Maid & Cleaning",
    priority: "High",
    status: "Pending Confirmation",
    dueDate: "2026-08-31",
    dueTime: "05:00 PM",
    location: "Main Residence (Sector F-7/2, Islamabad)",
    notes: "Use blue cleaning supplies stored in the utility closet.",
    createdAt: "31 Aug 2026 — 02:28 PM",
    completedAt: null,
    completionNote: "Guest bedroom cleaned thoroughly, bedsheets changed with fresh blue linens, and room prepared for visitors.",
    employerVerification: {
      status: "pending",
      confirmedAt: null,
      confirmedBy: null,
      rejectedAt: null,
      rejectedBy: null,
      rejectionReason: null
    },
    history: [
      { id: "h-1001-3", timestamp: "31 Aug 2026 — 04:42 PM", action: "Employee marked task as Done", actor: "employee", actorName: "Fatima Bibi", category: "completion", note: "Guest room cleaned and prepared." },
      { id: "h-1001-2", timestamp: "31 Aug 2026 — 03:10 PM", action: "Employee started task", actor: "employee", actorName: "Fatima Bibi", category: "status_change", note: "" },
      { id: "h-1001-1", timestamp: "31 Aug 2026 — 02:28 PM", action: "Task created & assigned to Fatima Bibi", actor: "employer", actorName: "Ahmed Ali", category: "assignment", note: "" }
    ]
  },
  {
    id: "TSK-1002",
    title: "Prepare Family Dinner & Dessert Menu",
    description: "Cook Chicken Biryani, Mint Raita, and Kheer dessert for 6 family guests.",
    employerId: "EMP-001",
    employerName: "Ahmed Ali",
    employeeId: 102,
    employeeName: "Chef Tariq Mahmood",
    employeeRole: "Home Chef & Cooking",
    priority: "Normal",
    status: "In Progress",
    dueDate: "2026-08-31",
    dueTime: "07:30 PM",
    location: "Kitchen & Dining Hall",
    notes: "Spices should be mild as requested by guests.",
    createdAt: "31 Aug 2026 — 01:15 PM",
    completedAt: null,
    completionNote: "",
    employerVerification: {
      status: "pending",
      confirmedAt: null,
      confirmedBy: null,
      rejectedAt: null,
      rejectedBy: null,
      rejectionReason: null
    },
    history: [
      { id: "h-1002-2", timestamp: "31 Aug 2026 — 03:30 PM", action: "Employee started task", actor: "employee", actorName: "Chef Tariq Mahmood", category: "status_change", note: "" },
      { id: "h-1002-1", timestamp: "31 Aug 2026 — 01:15 PM", action: "Task created & assigned to Chef Tariq Mahmood", actor: "employer", actorName: "Ahmed Ali", category: "assignment", note: "" }
    ]
  },
  {
    id: "TSK-1003",
    title: "Iron Weekly Family Wardrobe & Fold Laundry",
    description: "Iron 12 formal shirts and 4 suits for the upcoming office week.",
    employerId: "EMP-001",
    employerName: "Ahmed Ali",
    employeeId: 101,
    employeeName: "Fatima Bibi",
    employeeRole: "House Maid & Cleaning",
    priority: "High",
    status: "Reassigned",
    dueDate: "2026-08-31",
    dueTime: "06:00 PM",
    location: "Laundry Room",
    notes: "Steam iron delicate silk shirts gently.",
    createdAt: "31 Aug 2026 — 10:00 AM",
    completedAt: null,
    completionNote: "Ironed shirts and placed on laundry rack.",
    employerVerification: {
      status: "rejected",
      confirmedAt: null,
      confirmedBy: null,
      rejectedAt: "31 Aug 2026 — 01:45 PM",
      rejectedBy: "Ahmed Ali",
      rejectionReason: "Formal suits were left unironed and trousers were not folded properly."
    },
    history: [
      { id: "h-1003-4", timestamp: "31 Aug 2026 — 01:45 PM", action: "Task reassigned to employee", actor: "employer", actorName: "Ahmed Ali", category: "reassignment", note: "" },
      { id: "h-1003-3", timestamp: "31 Aug 2026 — 01:45 PM", action: "Employer rejected completion", actor: "employer", actorName: "Ahmed Ali", category: "rejection", note: "Formal suits were left unironed and trousers were not folded properly." },
      { id: "h-1003-2", timestamp: "31 Aug 2026 — 01:20 PM", action: "Employee marked task as Done", actor: "employee", actorName: "Fatima Bibi", category: "completion", note: "Ironed shirts and placed on laundry rack." },
      { id: "h-1003-1", timestamp: "31 Aug 2026 — 10:00 AM", action: "Task created & assigned to Fatima Bibi", actor: "employer", actorName: "Ahmed Ali", category: "assignment", note: "" }
    ]
  },
  {
    id: "TSK-1004",
    title: "Sanitize Main Gate & Register Night Visitors",
    description: "Monitor front gate CCTV feeds and record incoming vehicle license plates.",
    employerId: "EMP-001",
    employerName: "Ahmed Ali",
    employeeId: 104,
    employeeName: "Subedar Jan Nisar",
    employeeRole: "24/7 Security Guard",
    priority: "Urgent",
    status: "Assigned",
    dueDate: "2026-08-31",
    dueTime: "10:00 PM",
    location: "Main Entrance Gate",
    notes: "Check visitor CNICs before gate clearance.",
    createdAt: "31 Aug 2026 — 08:00 AM",
    completedAt: null,
    completionNote: "",
    employerVerification: {
      status: "pending",
      confirmedAt: null,
      confirmedBy: null,
      rejectedAt: null,
      rejectedBy: null,
      rejectionReason: null
    },
    history: [
      { id: "h-1004-1", timestamp: "31 Aug 2026 — 08:00 AM", action: "Task created & assigned to Subedar Jan Nisar", actor: "employer", actorName: "Ahmed Ali", category: "assignment", note: "" }
    ]
  },
  {
    id: "TSK-1005",
    title: "Garden Lawn Mowing & Plant Watering",
    description: "Water front lawn flower beds and trim hedge borders.",
    employerId: "EMP-001",
    employerName: "Ahmed Ali",
    employeeId: 101,
    employeeName: "Fatima Bibi",
    employeeRole: "House Maid & Cleaning",
    priority: "Low",
    status: "Completed",
    dueDate: "2026-08-29",
    dueTime: "11:00 AM",
    location: "Front Garden",
    notes: "Turn off water hose after 30 minutes.",
    createdAt: "29 Aug 2026 — 09:00 AM",
    completedAt: "29 Aug 2026 — 01:30 PM",
    completionNote: "Lawn mowed, hedges trimmed neatly, and flowers watered.",
    employerVerification: {
      status: "confirmed",
      confirmedAt: "29 Aug 2026 — 01:30 PM",
      confirmedBy: "Ahmed Ali",
      rejectedAt: null,
      rejectedBy: null,
      rejectionReason: null
    },
    history: [
      { id: "h-1005-4", timestamp: "29 Aug 2026 — 01:30 PM", action: "Employer confirmed completion", actor: "employer", actorName: "Ahmed Ali", category: "confirmation", note: "" },
      { id: "h-1005-3", timestamp: "29 Aug 2026 — 12:15 PM", action: "Employee marked task as Done", actor: "employee", actorName: "Fatima Bibi", category: "completion", note: "Lawn mowed and flowers watered." },
      { id: "h-1005-2", timestamp: "29 Aug 2026 — 10:00 AM", action: "Employee started task", actor: "employee", actorName: "Fatima Bibi", category: "status_change", note: "" },
      { id: "h-1005-1", timestamp: "29 Aug 2026 — 09:00 AM", action: "Task created & assigned to Fatima Bibi", actor: "employer", actorName: "Ahmed Ali", category: "assignment", note: "" }
    ]
  },
  {
    id: "TSK-1006",
    title: "Bathroom Deep Cleaning & Plumbing Check",
    description: "Deep clean master bathroom tiles, sanitize sinks, and inspect taps for leaks.",
    employerId: "EMP-001",
    employerName: "Ahmed Ali",
    employeeId: 101,
    employeeName: "Fatima Bibi",
    employeeRole: "House Maid & Cleaning",
    priority: "Urgent",
    status: "Overdue",
    dueDate: "2026-08-30",
    dueTime: "04:00 PM",
    location: "Master Suite Bathroom",
    notes: "Report any fixture leakages immediately.",
    createdAt: "30 Aug 2026 — 09:00 AM",
    completedAt: null,
    completionNote: "",
    employerVerification: {
      status: "pending",
      confirmedAt: null,
      confirmedBy: null,
      rejectedAt: null,
      rejectedBy: null,
      rejectionReason: null
    },
    history: [
      { id: "h-1006-1", timestamp: "30 Aug 2026 — 09:00 AM", action: "Task created & assigned to Fatima Bibi", actor: "employer", actorName: "Ahmed Ali", category: "assignment", note: "" }
    ]
  }
];

export const initialBookings = [
  {
    id: "BK-8801",
    jobId: 101,
    service: "House Cleaning & Maid",
    providerName: "Fatima Bibi",
    employerName: "Ahmed Ali",
    city: "Islamabad",
    date: "2026-08-30",
    timeSlot: "09:00 AM - 01:00 PM",
    price: 6000,
    status: "confirmed"
  },
  {
    id: "BK-8802",
    jobId: 102,
    service: "Home Chef & Cooking",
    providerName: "Chef Tariq Mahmood",
    employerName: "Ahmed Ali",
    city: "Islamabad",
    date: "2026-08-31",
    timeSlot: "05:00 PM - 09:00 PM",
    price: 10000,
    status: "pending"
  },
  {
    id: "BK-8803",
    jobId: 103,
    service: "Personal & Family Driver",
    providerName: "Muhammad Ali Raza",
    employerName: "Sara Khan",
    city: "Rawalpindi",
    date: "2026-08-28",
    timeSlot: "08:00 AM - 05:00 PM",
    price: 16200,
    status: "completed"
  }
];

export const initialAttendance = [
  { id: 1, date: "2026-08-30", employeeName: "Fatima Bibi", status: "Present", checkIn: "08:58 AM", checkOut: "05:05 PM", city: "Islamabad" },
  { id: 2, date: "2026-08-29", employeeName: "Fatima Bibi", status: "Present", checkIn: "09:02 AM", checkOut: "05:00 PM", city: "Islamabad" },
  { id: 3, date: "2026-08-28", employeeName: "Fatima Bibi", status: "Present", checkIn: "08:55 AM", checkOut: "04:58 PM", city: "Islamabad" },
  { id: 4, date: "2026-08-27", employeeName: "Chef Tariq Mahmood", status: "Present", checkIn: "04:45 PM", checkOut: "09:15 PM", city: "Islamabad" },
  { id: 5, date: "2026-08-26", employeeName: "Muhammad Ali Raza", status: "Leave", checkIn: "-", checkOut: "-", city: "Rawalpindi" }
];

export const initialPayments = [
  { id: "PAY-901", invoiceNo: "INV-2026-01", description: "Monthly Maid Subscription", amount: 25000, status: "Paid", date: "2026-08-25", method: "JazzCash / Card" },
  { id: "PAY-902", invoiceNo: "INV-2026-02", description: "Weekend Chef Service", amount: 10000, status: "Paid", date: "2026-08-20", method: "Bank Transfer" },
  { id: "PAY-903", invoiceNo: "INV-2026-03", description: "Driver Security Deposit", amount: 15000, status: "Pending", date: "2026-08-30", method: "Easypaisa" }
];

export const initialNotifications = [
  { id: 1, title: "Booking Confirmed", message: "Your booking for Fatima Bibi on Aug 30 has been confirmed.", date: "10 mins ago", read: false },
  { id: 2, title: "Attendance Marked", message: "Fatima Bibi checked in at 08:58 AM today.", date: "2 hours ago", read: false },
  { id: 3, title: "CNIC Verification Approved", message: "Admin verified your document uploads successfully.", date: "1 day ago", read: true }
];

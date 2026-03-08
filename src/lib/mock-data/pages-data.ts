/**
 * Extended mock data used by page components.
 * This file provides all the data that individual pages need beyond
 * what the core mock-data modules export.
 */

// ============================================================
// NATIONAL DASHBOARD DATA
// ============================================================

export const monthlyDisbursementTrend = [
  { month: "Jan 2025", amount: 3200 },
  { month: "Feb 2025", amount: 3400 },
  { month: "Mar 2025", amount: 3100 },
  { month: "Apr 2025", amount: 3600 },
  { month: "May 2025", amount: 3800 },
  { month: "Jun 2025", amount: 4000 },
  { month: "Jul 2025", amount: 3900 },
  { month: "Aug 2025", amount: 4200 },
  { month: "Sep 2025", amount: 4100 },
  { month: "Oct 2025", amount: 4500 },
  { month: "Nov 2025", amount: 4300 },
  { month: "Dec 2025", amount: 4600 },
];

export const recentFraudAlerts = [
  { id: "FA-001", type: "Duplicate NID", district: "Dhaka", severity: "Critical" as const, date: "2026-03-04", status: "Open" as const, details: "Same NID registered in 3 different upazilas with different names" },
  { id: "FA-002", type: "Ghost Beneficiary", district: "Chittagong", severity: "High" as const, date: "2026-03-03", status: "Investigating" as const, details: "Beneficiary address does not exist, geo-verification failed" },
  { id: "FA-003", type: "Income Mismatch", district: "Rajshahi", severity: "Medium" as const, date: "2026-03-03", status: "Open" as const, details: "Declared income contradicts tax records" },
  { id: "FA-004", type: "Geo-fence Violation", district: "Sylhet", severity: "High" as const, date: "2026-03-02", status: "Open" as const, details: "Registration submitted from 50km outside assigned area" },
  { id: "FA-005", type: "Unusual Pattern", district: "Khulna", severity: "Low" as const, date: "2026-03-02", status: "Resolved" as const, details: "Multiple registrations from same device within 1 hour" },
  { id: "FA-006", type: "Face Match Failure", district: "Barisal", severity: "Medium" as const, date: "2026-03-01", status: "Investigating" as const, details: "Photo submitted does not match NID photo (23% match)" },
  { id: "FA-007", type: "Duplicate NID", district: "Rangpur", severity: "Critical" as const, date: "2026-03-01", status: "Open" as const, details: "NID number flagged in national deduplication system" },
  { id: "FA-008", type: "SIM Swap", district: "Mymensingh", severity: "High" as const, date: "2026-02-28", status: "Open" as const, details: "Phone number changed 3 times in last 30 days" },
  { id: "FA-009", type: "Proxy Collection", district: "Dhaka", severity: "Medium" as const, date: "2026-02-28", status: "Resolved" as const, details: "Different person collected payment using beneficiary credentials" },
  { id: "FA-010", type: "Data Tampering", district: "Chittagong", severity: "Critical" as const, date: "2026-02-27", status: "Investigating" as const, details: "Field officer modified household data post-approval" },
];

export const griScoreByDistrict = [
  { district: "Dhaka", score: 78 },
  { district: "Chittagong", score: 65 },
  { district: "Rajshahi", score: 45 },
  { district: "Sylhet", score: 52 },
  { district: "Khulna", score: 38 },
  { district: "Barisal", score: 71 },
  { district: "Rangpur", score: 42 },
  { district: "Mymensingh", score: 55 },
];

// ============================================================
// DISTRICT DASHBOARD DATA
// ============================================================

export const districtStats = {
  families: 245000,
  disbursed: 4820000000,
  pendingSurveys: 342,
  fraudAlerts: 28,
  activeGrievances: 156,
};

export const surveyQueue = [
  { id: "SRV-001", fieldOfficer: "Rahim Uddin", date: "2026-03-04", location: "Dhanmondi, Ward 15", status: "Pending" as const, faceMatch: 94, household: "Mohammad Ali", members: 5, nid: "1990123456789", phone: "01712345678" },
  { id: "SRV-002", fieldOfficer: "Fatima Begum", date: "2026-03-04", location: "Mirpur, Section 11", status: "Pending" as const, faceMatch: 87, household: "Karim Hossain", members: 4, nid: "1985234567890", phone: "01812345678" },
  { id: "SRV-003", fieldOfficer: "Rahim Uddin", date: "2026-03-03", location: "Mohammadpur, Block C", status: "Approved" as const, faceMatch: 96, household: "Nasreen Akter", members: 6, nid: "1978345678901", phone: "01912345678" },
  { id: "SRV-004", fieldOfficer: "Jamal Ahmed", date: "2026-03-03", location: "Uttara, Sector 7", status: "Rejected" as const, faceMatch: 42, household: "Rafiq Mia", members: 3, nid: "1982456789012", phone: "01612345678" },
  { id: "SRV-005", fieldOfficer: "Salma Khatun", date: "2026-03-03", location: "Gulshan, Block A", status: "Pending" as const, faceMatch: 91, household: "Abdul Wahab", members: 7, nid: "1975567890123", phone: "01512345678" },
  { id: "SRV-006", fieldOfficer: "Fatima Begum", date: "2026-03-02", location: "Badda, East Side", status: "Pending" as const, faceMatch: 88, household: "Shahida Begum", members: 4, nid: "1988678901234", phone: "01312345678" },
  { id: "SRV-007", fieldOfficer: "Jamal Ahmed", date: "2026-03-02", location: "Tejgaon, Industrial", status: "Approved" as const, faceMatch: 98, household: "Mizanur Rahman", members: 5, nid: "1992789012345", phone: "01412345678" },
  { id: "SRV-008", fieldOfficer: "Rahim Uddin", date: "2026-03-01", location: "Banani, Road 12", status: "Pending" as const, faceMatch: 92, household: "Halima Khatun", members: 3, nid: "1980890123456", phone: "01712345679" },
  { id: "SRV-009", fieldOfficer: "Salma Khatun", date: "2026-03-01", location: "Farmgate Area", status: "Approved" as const, faceMatch: 95, household: "Nurul Islam", members: 6, nid: "1977901234567", phone: "01812345679" },
  { id: "SRV-010", fieldOfficer: "Fatima Begum", date: "2026-03-01", location: "Shyamoli, Ring Road", status: "Rejected" as const, faceMatch: 35, household: "Anwar Hossain", members: 2, nid: "1983012345678", phone: "01912345679" },
];

export const beneficiaryList = [
  { id: "BEN-001", name: "Mohammad Ali", nid: "1990123456789", phone: "01712345678", fvs: 72, status: "Active" as const, lastPayment: "2026-02-10", program: "Family Card", upazila: "Dhanmondi" },
  { id: "BEN-002", name: "Karim Hossain", nid: "1985234567890", phone: "01812345678", fvs: 58, status: "Active" as const, lastPayment: "2026-02-10", program: "Allowance", upazila: "Mirpur" },
  { id: "BEN-003", name: "Nasreen Akter", nid: "1978345678901", phone: "01912345678", fvs: 85, status: "Active" as const, lastPayment: "2026-02-10", program: "Family Card", upazila: "Mohammadpur" },
  { id: "BEN-004", name: "Rafiq Mia", nid: "1982456789012", phone: "01612345678", fvs: 34, status: "Suspended" as const, lastPayment: "2026-01-10", program: "TCB", upazila: "Uttara" },
  { id: "BEN-005", name: "Abdul Wahab", nid: "1975567890123", phone: "01512345678", fvs: 91, status: "Active" as const, lastPayment: "2026-02-10", program: "Family Card", upazila: "Gulshan" },
  { id: "BEN-006", name: "Shahida Begum", nid: "1988678901234", phone: "01312345678", fvs: 67, status: "Active" as const, lastPayment: "2026-02-10", program: "Allowance", upazila: "Badda" },
  { id: "BEN-007", name: "Mizanur Rahman", nid: "1992789012345", phone: "01412345678", fvs: 44, status: "Pending" as const, lastPayment: "-", program: "Family Card", upazila: "Tejgaon" },
  { id: "BEN-008", name: "Halima Khatun", nid: "1980890123456", phone: "01712345679", fvs: 78, status: "Active" as const, lastPayment: "2026-02-10", program: "TCB", upazila: "Banani" },
  { id: "BEN-009", name: "Nurul Islam", nid: "1977901234567", phone: "01812345679", fvs: 63, status: "Active" as const, lastPayment: "2026-02-10", program: "Family Card", upazila: "Farmgate" },
  { id: "BEN-010", name: "Anwar Hossain", nid: "1983012345678", phone: "01912345679", fvs: 21, status: "Inactive" as const, lastPayment: "2025-12-10", program: "Allowance", upazila: "Shyamoli" },
  { id: "BEN-011", name: "Rashida Begum", nid: "1986123456700", phone: "01612345679", fvs: 55, status: "Active" as const, lastPayment: "2026-02-10", program: "Family Card", upazila: "Dhanmondi" },
  { id: "BEN-012", name: "Joynal Abedin", nid: "1979234567801", phone: "01512345679", fvs: 82, status: "Active" as const, lastPayment: "2026-02-10", program: "TCB", upazila: "Mirpur" },
];

export const beneficiaryProfile = {
  id: "BEN-001",
  name: "Mohammad Ali",
  nid: "1990123456789",
  phone: "01712345678",
  dob: "1990-05-15",
  gender: "Male",
  fvs: 72,
  fps: 65,
  status: "Active" as const,
  address: "House 12, Road 5, Dhanmondi, Dhaka-1205",
  registeredDate: "2024-06-15",
  lastVerified: "2026-01-20",
  householdMembers: [
    { name: "Mohammad Ali", relation: "Head", age: 35, gender: "Male", nid: "1990123456789", education: "HSC", occupation: "Day Laborer" },
    { name: "Fatima Ali", relation: "Wife", age: 30, gender: "Female", nid: "1995234567890", education: "SSC", occupation: "Homemaker" },
    { name: "Rahim Ali", relation: "Son", age: 12, gender: "Male", nid: "-", education: "Class 6", occupation: "Student" },
    { name: "Rahima Ali", relation: "Daughter", age: 8, gender: "Female", nid: "-", education: "Class 3", occupation: "Student" },
    { name: "Ayesha Begum", relation: "Mother", age: 60, gender: "Female", nid: "1965345678901", education: "None", occupation: "None" },
  ],
  paymentHistory: [
    { date: "2026-02-10", amount: 2000, program: "Family Card", status: "Completed", provider: "bKash" },
    { date: "2026-01-10", amount: 2000, program: "Family Card", status: "Completed", provider: "bKash" },
    { date: "2025-12-10", amount: 2000, program: "Family Card", status: "Completed", provider: "bKash" },
    { date: "2025-11-10", amount: 2000, program: "Family Card", status: "Completed", provider: "bKash" },
    { date: "2025-10-10", amount: 2000, program: "Family Card", status: "Failed", provider: "bKash" },
    { date: "2025-10-12", amount: 2000, program: "Family Card", status: "Completed", provider: "Nagad" },
    { date: "2025-09-10", amount: 2000, program: "Family Card", status: "Completed", provider: "bKash" },
    { date: "2025-08-10", amount: 1500, program: "Family Card", status: "Completed", provider: "bKash" },
  ],
  scoreHistory: [
    { date: "2026-02-01", fvs: 72, fps: 65 },
    { date: "2026-01-01", fvs: 68, fps: 60 },
    { date: "2025-12-01", fvs: 65, fps: 55 },
    { date: "2025-11-01", fvs: 62, fps: 50 },
    { date: "2025-10-01", fvs: 58, fps: 45 },
    { date: "2025-09-01", fvs: 55, fps: 42 },
  ],
  verificationRecords: [
    { date: "2026-01-20", type: "Annual Re-verification", officer: "Rahim Uddin", result: "Passed", faceMatch: 96 },
    { date: "2025-07-15", type: "Spot Check", officer: "Fatima Begum", result: "Passed", faceMatch: 94 },
    { date: "2025-01-10", type: "Annual Re-verification", officer: "Rahim Uddin", result: "Passed", faceMatch: 97 },
    { date: "2024-06-15", type: "Initial Registration", officer: "Jamal Ahmed", result: "Passed", faceMatch: 99 },
  ],
  grievances: [
    { id: "GRV-045", date: "2025-11-05", category: "Payment Delay", status: "Resolved", description: "October payment failed, requested re-processing" },
    { id: "GRV-112", date: "2025-08-20", category: "Amount Dispute", status: "Resolved", description: "Expected 2000 but received 1500" },
  ],
};

export const disbursementCycle = {
  currentPhase: 3,
  phases: [
    { name: "Eligibility Check", status: "complete" as const, date: "2026-02-25" },
    { name: "Review & Audit", status: "complete" as const, date: "2026-02-28" },
    { name: "Batch Creation", status: "complete" as const, date: "2026-03-01" },
    { name: "Approval", status: "active" as const, date: "2026-03-03" },
    { name: "Processing", status: "pending" as const, date: "-" },
    { name: "Complete", status: "pending" as const, date: "-" },
  ],
  failedTransactions: [
    { id: "TXN-001", beneficiary: "Rafiq Mia", amount: 2000, error: "Invalid MFS account", retryStatus: "Scheduled", date: "2026-03-01" },
    { id: "TXN-002", beneficiary: "Anwar Hossain", amount: 2000, error: "Account suspended", retryStatus: "Manual Review", date: "2026-03-01" },
    { id: "TXN-003", beneficiary: "Shahidul Islam", amount: 1500, error: "Network timeout", retryStatus: "Retried - Success", date: "2026-02-28" },
    { id: "TXN-004", beneficiary: "Mosammat Renu", amount: 2000, error: "KYC mismatch", retryStatus: "Pending", date: "2026-02-28" },
    { id: "TXN-005", beneficiary: "Habibur Rahman", amount: 2000, error: "Daily limit exceeded", retryStatus: "Scheduled", date: "2026-02-27" },
    { id: "TXN-006", beneficiary: "Jahanara Begum", amount: 1500, error: "Wrong account number", retryStatus: "Manual Review", date: "2026-02-27" },
    { id: "TXN-007", beneficiary: "Md Faruk", amount: 2000, error: "Provider downtime", retryStatus: "Retried - Success", date: "2026-02-26" },
  ],
  reconciliation: {
    treasuryAllocated: 4820000000,
    beftnSettled: 4650000000,
    mfsConfirmed: 4580000000,
  },
};

export const grievanceList = [
  { id: "GRV-201", ticket: "TK-2026-0201", category: "Payment Delay", beneficiary: "Mohammad Ali", date: "2026-03-04", slaHours: 48, slaRemaining: 36, status: "Open" as const, assignedTo: "Rahim Uddin" },
  { id: "GRV-202", ticket: "TK-2026-0202", category: "Amount Dispute", beneficiary: "Karim Hossain", date: "2026-03-03", slaHours: 48, slaRemaining: 12, status: "In Progress" as const, assignedTo: "Fatima Begum" },
  { id: "GRV-203", ticket: "TK-2026-0203", category: "Eligibility Query", beneficiary: "Nasreen Akter", date: "2026-03-02", slaHours: 72, slaRemaining: 48, status: "Open" as const, assignedTo: "Unassigned" },
  { id: "GRV-204", ticket: "TK-2026-0204", category: "Data Correction", beneficiary: "Rafiq Mia", date: "2026-03-01", slaHours: 24, slaRemaining: -8, status: "Overdue" as const, assignedTo: "Jamal Ahmed" },
  { id: "GRV-205", ticket: "TK-2026-0205", category: "Payment Delay", beneficiary: "Abdul Wahab", date: "2026-02-28", slaHours: 48, slaRemaining: -24, status: "Overdue" as const, assignedTo: "Salma Khatun" },
  { id: "GRV-206", ticket: "TK-2026-0206", category: "MFS Issue", beneficiary: "Shahida Begum", date: "2026-03-04", slaHours: 24, slaRemaining: 18, status: "Open" as const, assignedTo: "Rahim Uddin" },
  { id: "GRV-207", ticket: "TK-2026-0207", category: "TCB Complaint", beneficiary: "Mizanur Rahman", date: "2026-03-03", slaHours: 48, slaRemaining: 30, status: "In Progress" as const, assignedTo: "Fatima Begum" },
  { id: "GRV-208", ticket: "TK-2026-0208", category: "Eligibility Query", beneficiary: "Halima Khatun", date: "2026-02-27", slaHours: 72, slaRemaining: 2, status: "In Progress" as const, assignedTo: "Jamal Ahmed" },
  { id: "GRV-209", ticket: "TK-2026-0209", category: "Data Correction", beneficiary: "Nurul Islam", date: "2026-03-04", slaHours: 24, slaRemaining: 20, status: "Open" as const, assignedTo: "Unassigned" },
  { id: "GRV-210", ticket: "TK-2026-0210", category: "Payment Delay", beneficiary: "Anwar Hossain", date: "2026-02-25", slaHours: 48, slaRemaining: -72, status: "Overdue" as const, assignedTo: "Salma Khatun" },
];

export const fieldOfficerList = [
  { id: "FO-001", name: "Rahim Uddin", registrations: 28, rejectionRate: 5, qualityScore: 92, syncFrequency: "2 hrs", areas: "Dhanmondi, Banani", lastSync: "2026-03-05 10:30", battery: 78, storage: 45 },
  { id: "FO-002", name: "Fatima Begum", registrations: 32, rejectionRate: 8, qualityScore: 88, syncFrequency: "1 hr", areas: "Mirpur, Badda, Shyamoli", lastSync: "2026-03-05 11:15", battery: 92, storage: 32 },
  { id: "FO-003", name: "Jamal Ahmed", registrations: 18, rejectionRate: 15, qualityScore: 74, syncFrequency: "4 hrs", areas: "Uttara, Tejgaon", lastSync: "2026-03-05 08:00", battery: 34, storage: 67 },
  { id: "FO-004", name: "Salma Khatun", registrations: 35, rejectionRate: 3, qualityScore: 95, syncFrequency: "30 min", areas: "Gulshan, Farmgate", lastSync: "2026-03-05 11:45", battery: 65, storage: 28 },
  { id: "FO-005", name: "Habib Rahman", registrations: 22, rejectionRate: 12, qualityScore: 79, syncFrequency: "3 hrs", areas: "Mohammadpur, Kolabagan", lastSync: "2026-03-05 09:20", battery: 55, storage: 51 },
  { id: "FO-006", name: "Aisha Siddiqui", registrations: 30, rejectionRate: 6, qualityScore: 90, syncFrequency: "1 hr", areas: "Wari, Old Dhaka", lastSync: "2026-03-05 11:00", battery: 88, storage: 38 },
  { id: "FO-007", name: "Kamal Hasan", registrations: 15, rejectionRate: 20, qualityScore: 68, syncFrequency: "6 hrs", areas: "Keraniganj", lastSync: "2026-03-04 22:00", battery: 12, storage: 85 },
  { id: "FO-008", name: "Nusrat Jahan", registrations: 26, rejectionRate: 7, qualityScore: 87, syncFrequency: "2 hrs", areas: "Savar, Ashulia", lastSync: "2026-03-05 10:00", battery: 71, storage: 42 },
];

// ============================================================
// TCB DATA
// ============================================================

export const tcbInventoryData = [
  { item: "Rice", quantity: 5000, unit: "MT", distributed: 3200, percentage: 64 },
  { item: "Oil", quantity: 2000, unit: "MT", distributed: 1600, percentage: 80 },
  { item: "Sugar", quantity: 1500, unit: "MT", distributed: 900, percentage: 60 },
  { item: "Lentils", quantity: 1800, unit: "MT", distributed: 1100, percentage: 61 },
  { item: "Onion", quantity: 2500, unit: "MT", distributed: 2100, percentage: 84 },
];

export const tcbDistributionPoints = [
  { id: "DP-001", location: "Dhanmondi Point A", rice: 120, oil: 45, sugar: 30, lentils: 40, onion: 55, status: "Active" as const },
  { id: "DP-002", location: "Mirpur Point B", rice: 80, oil: 20, sugar: 15, lentils: 25, onion: 30, status: "Low Stock" as const },
  { id: "DP-003", location: "Uttara Center", rice: 200, oil: 80, sugar: 60, lentils: 70, onion: 90, status: "Active" as const },
  { id: "DP-004", location: "Mohammadpur Hub", rice: 50, oil: 10, sugar: 8, lentils: 12, onion: 15, status: "Critical" as const },
  { id: "DP-005", location: "Gulshan Distribution", rice: 150, oil: 60, sugar: 45, lentils: 55, onion: 70, status: "Active" as const },
  { id: "DP-006", location: "Banani Point C", rice: 90, oil: 35, sugar: 25, lentils: 30, onion: 40, status: "Active" as const },
  { id: "DP-007", location: "Tejgaon Center", rice: 30, oil: 5, sugar: 3, lentils: 8, onion: 10, status: "Critical" as const },
  { id: "DP-008", location: "Badda Point D", rice: 110, oil: 50, sugar: 35, lentils: 45, onion: 60, status: "Active" as const },
];

export const tcbDistributionEvents = [
  { id: "EVT-001", truckId: "TRK-045", location: "Dhanmondi Point A", startTime: "2026-03-05 09:00", familiesServed: 120, remaining: 80, status: "Active" as const },
  { id: "EVT-002", truckId: "TRK-067", location: "Mirpur Point B", startTime: "2026-03-05 08:30", familiesServed: 95, remaining: 5, status: "Finishing" as const },
  { id: "EVT-003", truckId: "TRK-023", location: "Uttara Center", startTime: "2026-03-05 10:00", familiesServed: 45, remaining: 155, status: "Active" as const },
  { id: "EVT-004", truckId: "TRK-089", location: "Gulshan Distribution", startTime: "2026-03-05 09:30", familiesServed: 78, remaining: 122, status: "Active" as const },
  { id: "EVT-005", truckId: "TRK-012", location: "Banani Point C", startTime: "2026-03-05 07:00", familiesServed: 200, remaining: 0, status: "Completed" as const },
  { id: "EVT-006", truckId: "TRK-056", location: "Badda Point D", startTime: "2026-03-05 10:30", familiesServed: 30, remaining: 170, status: "Active" as const },
];

export const otpVerificationLog = [
  { time: "11:45:23", beneficiary: "Mohammad Ali", status: "Verified" as const, attempt: 1 },
  { time: "11:44:10", beneficiary: "Karim Hossain", status: "Verified" as const, attempt: 1 },
  { time: "11:43:55", beneficiary: "Unknown", status: "Failed" as const, attempt: 3 },
  { time: "11:42:30", beneficiary: "Nasreen Akter", status: "Verified" as const, attempt: 2 },
  { time: "11:41:15", beneficiary: "Abdul Wahab", status: "Verified" as const, attempt: 1 },
  { time: "11:40:02", beneficiary: "Shahida Begum", status: "Verified" as const, attempt: 1 },
  { time: "11:38:45", beneficiary: "Unknown", status: "Failed" as const, attempt: 3 },
  { time: "11:37:20", beneficiary: "Halima Khatun", status: "Verified" as const, attempt: 1 },
  { time: "11:36:05", beneficiary: "Nurul Islam", status: "Expired" as const, attempt: 1 },
  { time: "11:35:00", beneficiary: "Rashida Begum", status: "Verified" as const, attempt: 1 },
];

export const tcbReconciliationData = {
  items: [
    { item: "Rice", allocated: 5000, distributed: 3200, remaining: 1800, unit: "MT" },
    { item: "Oil", allocated: 2000, distributed: 1600, remaining: 400, unit: "MT" },
    { item: "Sugar", allocated: 1500, distributed: 900, remaining: 600, unit: "MT" },
    { item: "Lentils", allocated: 1800, distributed: 1100, remaining: 700, unit: "MT" },
    { item: "Onion", allocated: 2500, distributed: 2100, remaining: 400, unit: "MT" },
  ],
  discrepancies: [
    { item: "Oil", expected: 1650, actual: 1600, difference: 50, percentage: 3.03, status: "Warning" as const },
    { item: "Sugar", expected: 950, actual: 900, difference: 50, percentage: 5.26, status: "Alert" as const },
  ],
};

// ============================================================
// FIELD OFFICER DATA
// ============================================================

export const fieldOfficerDashboard = {
  todaysTasks: 8, completed: 3, pendingSync: 2, qualityScore: 92,
  assignments: [
    { id: "ASN-001", household: "Habibur Rahman", address: "45 Mirpur Road, Section 2", time: "2:00 PM", type: "New Registration" as const },
    { id: "ASN-002", household: "Momena Begum", address: "12 Dhanmondi R/A, Road 8", time: "3:30 PM", type: "Re-verification" as const },
    { id: "ASN-003", household: "Shafiq Ahmed", address: "78 Banani, Block C", time: "4:00 PM", type: "New Registration" as const },
    { id: "ASN-004", household: "Josna Begum", address: "23 Mohammadpur, Block D", time: "4:30 PM", type: "Spot Check" as const },
    { id: "ASN-005", household: "Razzak Mia", address: "56 Uttara, Sector 5", time: "Tomorrow 9:00 AM", type: "New Registration" as const },
  ],
};

export const fieldOfficerTasks = [
  { id: "TSK-001", household: "Habibur Rahman", address: "45 Mirpur Road, Section 2", priority: "High" as const, type: "New Registration" as const, status: "Assigned" as const },
  { id: "TSK-002", household: "Momena Begum", address: "12 Dhanmondi R/A, Road 8", priority: "Medium" as const, type: "Re-verification" as const, status: "Assigned" as const },
  { id: "TSK-003", household: "Shafiq Ahmed", address: "78 Banani, Block C", priority: "High" as const, type: "New Registration" as const, status: "Assigned" as const },
  { id: "TSK-004", household: "Josna Begum", address: "23 Mohammadpur, Block D", priority: "Low" as const, type: "Spot Check" as const, status: "Assigned" as const },
  { id: "TSK-005", household: "Razzak Mia", address: "56 Uttara, Sector 5", priority: "High" as const, type: "New Registration" as const, status: "Pending" as const },
  { id: "TSK-006", household: "Amina Khatun", address: "34 Farmgate, Lane 3", priority: "Medium" as const, type: "Re-verification" as const, status: "Completed" as const },
  { id: "TSK-007", household: "Bellal Hossain", address: "90 Gulshan, Road 14", priority: "High" as const, type: "New Registration" as const, status: "Completed" as const },
  { id: "TSK-008", household: "Saleha Begum", address: "67 Shyamoli, Ring Road", priority: "Low" as const, type: "Spot Check" as const, status: "Completed" as const },
  { id: "TSK-009", household: "Tipu Sultan", address: "11 Tejgaon, Industrial", priority: "Medium" as const, type: "New Registration" as const, status: "Pending" as const },
  { id: "TSK-010", household: "Kulsum Begum", address: "88 Badda, East Side", priority: "High" as const, type: "Re-verification" as const, status: "Assigned" as const },
];

export const fieldOfficerProfile = {
  name: "Rahim Uddin", id: "FO-001", phone: "01712345678", email: "rahim.uddin@familycard.gov.bd",
  designation: "Senior Field Officer", district: "Dhaka", upazila: "Dhanmondi", joinDate: "2024-03-15",
  totalRegistrations: 847, monthlyAvg: 28, qualityScore: 92, rejectionRate: 5,
  device: { model: "Samsung Galaxy A14", os: "Android 14", appVersion: "2.4.1", lastSync: "2026-03-05 11:30", battery: 78, storage: "45% used" },
  syncHistory: [
    { date: "2026-03-05 11:30", records: 3, status: "Success" as const },
    { date: "2026-03-05 09:15", records: 5, status: "Success" as const },
    { date: "2026-03-04 17:45", records: 8, status: "Success" as const },
    { date: "2026-03-04 12:30", records: 2, status: "Partial" as const },
    { date: "2026-03-03 18:00", records: 10, status: "Success" as const },
    { date: "2026-03-03 09:00", records: 4, status: "Success" as const },
  ],
};

// ============================================================
// BENEFICIARY PORTAL DATA
// ============================================================

export const beneficiaryPortal = {
  lastPayment: { amount: 2000, date: "10 ফেব্রুয়ারি 2026", program: "Family Card" },
  nextPayment: { date: "10 মার্চ 2026", amount: 2000 },
  fvsScore: 72, fpsScore: 65,
  scoreFactors: [
    { factor: "Education", score: 80, weight: 20 },
    { factor: "Health", score: 65, weight: 20 },
    { factor: "Savings", score: 55, weight: 20 },
    { factor: "Skills", score: 70, weight: 20 },
    { factor: "Income", score: 90, weight: 20 },
  ],
  payments: [
    { date: "10 ফেব্রুয়ারি 2026", amount: 2000, program: "Family Card", status: "Completed" as const, provider: "bKash" },
    { date: "10 জানুয়ারি 2026", amount: 2000, program: "Family Card", status: "Completed" as const, provider: "bKash" },
    { date: "10 ডিসেম্বর 2025", amount: 2000, program: "Family Card", status: "Completed" as const, provider: "bKash" },
    { date: "10 নভেম্বর 2025", amount: 2000, program: "Family Card", status: "Completed" as const, provider: "bKash" },
    { date: "10 অক্টোবর 2025", amount: 2000, program: "Family Card", status: "Failed" as const, provider: "bKash" },
    { date: "12 অক্টোবর 2025", amount: 2000, program: "Family Card", status: "Completed" as const, provider: "Nagad" },
    { date: "10 সেপ্টেম্বর 2025", amount: 2000, program: "Family Card", status: "Completed" as const, provider: "bKash" },
    { date: "10 আগস্ট 2025", amount: 1500, program: "Family Card", status: "Completed" as const, provider: "bKash" },
  ],
  tcbSchedule: [
    { date: "12 মার্চ 2026", time: "9:00 AM - 4:00 PM", location: "Dhanmondi Point A", items: "Rice, Oil, Lentils" },
    { date: "19 মার্চ 2026", time: "9:00 AM - 4:00 PM", location: "Dhanmondi Point A", items: "Rice, Sugar, Onion" },
    { date: "26 মার্চ 2026", time: "9:00 AM - 4:00 PM", location: "Dhanmondi Point A", items: "Rice, Oil, Sugar, Lentils" },
    { date: "2 এপ্রিল 2026", time: "9:00 AM - 4:00 PM", location: "Dhanmondi Point A", items: "Rice, Oil" },
  ],
  grievances: [
    { id: "GRV-045", date: "5 নভেম্বর 2025", category: "Payment Delay", status: "Resolved" as const, description: "October payment failed" },
    { id: "GRV-112", date: "20 আগস্ট 2025", category: "Amount Dispute", status: "Resolved" as const, description: "Expected 2000 received 1500" },
  ],
};

export const womenEmpowerment = {
  videoLessons: [
    { id: "VL-001", title: "আর্থিক সাক্ষরতা: বেসিক", description: "টাকা সঞ্চয় ও বাজেট তৈরির মৌলিক ধারণা", duration: "15 min", status: "Completed" as const },
    { id: "VL-002", title: "মোবাইল ব্যাংকিং শিখুন", description: "bKash, Nagad ব্যবহার করে নিরাপদ লেনদেন", duration: "12 min", status: "In Progress" as const },
    { id: "VL-003", title: "ক্ষুদ্র ব্যবসা পরিকল্পনা", description: "ঘরে বসে ক্ষুদ্র ব্যবসা শুরু করার উপায়", duration: "20 min", status: "Not Started" as const },
    { id: "VL-004", title: "ঋণ ব্যবস্থাপনা", description: "দায়িত্বশীলভাবে ঋণ নেওয়া ও পরিশোধ", duration: "18 min", status: "Not Started" as const },
  ],
  savingsGoal: { current: 12000, target: 25000, currency: "৳" },
  loanProducts: [
    { id: "LP-001", name: "ক্ষুদ্র ঋণ - প্রাথমিক", amount: "৳10,000 - ৳25,000", rate: "8%", term: "12 months", provider: "BRAC" },
    { id: "LP-002", name: "নারী উদ্যোক্তা ঋণ", amount: "৳25,000 - ৳1,00,000", rate: "6%", term: "24 months", provider: "Grameen Bank" },
    { id: "LP-003", name: "কৃষি ঋণ", amount: "৳15,000 - ৳50,000", rate: "5%", term: "6 months", provider: "BRAC" },
  ],
  trainingPrograms: [
    { id: "TP-001", name: "সেলাই প্রশিক্ষণ", duration: "3 months", seats: 25, enrolled: 18, startDate: "1 এপ্রিল 2026" },
    { id: "TP-002", name: "হাঁস-মুরগি পালন", duration: "1 month", seats: 30, enrolled: 30, startDate: "15 মার্চ 2026" },
    { id: "TP-003", name: "কম্পিউটার বেসিক", duration: "2 months", seats: 20, enrolled: 12, startDate: "1 মে 2026" },
    { id: "TP-004", name: "খাদ্য প্রক্রিয়াজাতকরণ", duration: "2 months", seats: 15, enrolled: 8, startDate: "1 এপ্রিল 2026" },
  ],
};

// ============================================================
// ADMIN DATA
// ============================================================

export const users = [
  { id: "USR-001", name: "Dr. Rahman Khan", email: "rahman.khan@gov.bd", role: "Super Admin", roleKey: "super_admin", district: "All", district_id: null, upazila_id: null, status: "Active" as const, lastLogin: "2026-03-05 09:30", created_by: "System", managed_by: null },
  { id: "USR-002", name: "Aminul Haque", email: "aminul.h@gov.bd", role: "Secretary", roleKey: "secretary", district: "All", district_id: null, upazila_id: null, status: "Active" as const, lastLogin: "2026-03-05 08:00", created_by: "Dr. Rahman Khan", managed_by: "Dr. Rahman Khan" },
  { id: "USR-003", name: "Nasima Akter", email: "nasima.a@gov.bd", role: "Director", roleKey: "director", district: "All", district_id: null, upazila_id: null, status: "Active" as const, lastLogin: "2026-03-05 09:00", created_by: "Aminul Haque", managed_by: "Aminul Haque" },
  { id: "USR-004", name: "Ayesha Siddiq", email: "ayesha.s@gov.bd", role: "District Commissioner (DC)", roleKey: "dc", district: "Dhaka", district_id: 1, upazila_id: null, status: "Active" as const, lastLogin: "2026-03-05 10:15", created_by: "Nasima Akter", managed_by: "Nasima Akter" },
  { id: "USR-005", name: "Nusrat Jahan", email: "nusrat.j@gov.bd", role: "District Commissioner (DC)", roleKey: "dc", district: "Chittagong", district_id: 2, upazila_id: null, status: "Active" as const, lastLogin: "2026-03-05 09:45", created_by: "Nasima Akter", managed_by: "Nasima Akter" },
  { id: "USR-006", name: "Mizanur Rahman", email: "mizan.r@gov.bd", role: "UNO", roleKey: "uno", district: "Dhaka", district_id: 1, upazila_id: 1, status: "Active" as const, lastLogin: "2026-03-05 10:00", created_by: "Ayesha Siddiq", managed_by: "Ayesha Siddiq" },
  { id: "USR-007", name: "Shamim Ahmed", email: "shamim.a@gov.bd", role: "TCB Manager", roleKey: "tcb_manager", district: "Dhaka", district_id: 1, upazila_id: null, status: "Active" as const, lastLogin: "2026-03-05 08:00", created_by: "Ayesha Siddiq", managed_by: "Ayesha Siddiq" },
  { id: "USR-008", name: "Rashida Begum", email: "rashida.b@gov.bd", role: "SSO", roleKey: "sso", district: "Dhaka", district_id: 1, upazila_id: 1, status: "Active" as const, lastLogin: "2026-03-05 09:30", created_by: "Mizanur Rahman", managed_by: "Mizanur Rahman" },
  { id: "USR-009", name: "Rahim Uddin", email: "rahim.u@gov.bd", role: "Field Officer", roleKey: "field_officer", district: "Dhaka", district_id: 1, upazila_id: 1, status: "Active" as const, lastLogin: "2026-03-05 11:30", created_by: "Mizanur Rahman", managed_by: "Rashida Begum" },
  { id: "USR-010", name: "Fatima Begum", email: "fatima.b@gov.bd", role: "Field Officer", roleKey: "field_officer", district: "Dhaka", district_id: 1, upazila_id: 1, status: "Active" as const, lastLogin: "2026-03-05 11:15", created_by: "Mizanur Rahman", managed_by: "Rashida Begum" },
  { id: "USR-011", name: "Kamal Hasan", email: "kamal.h@gov.bd", role: "Field Officer", roleKey: "field_officer", district: "Dhaka", district_id: 1, upazila_id: 2, status: "Inactive" as const, lastLogin: "2026-03-04 22:00", created_by: "Ayesha Siddiq", managed_by: "Ayesha Siddiq" },
  { id: "USR-012", name: "Habib Rahman", email: "habib.r@gov.bd", role: "Analyst", roleKey: "analyst", district: "All", district_id: null, upazila_id: null, status: "Active" as const, lastLogin: "2026-03-04 16:30", created_by: "Dr. Rahman Khan", managed_by: "Nasima Akter" },
  { id: "USR-013", name: "Salma Khatun", email: "salma.k@gov.bd", role: "Field Officer", roleKey: "field_officer", district: "Rajshahi", district_id: 3, upazila_id: 5, status: "Active" as const, lastLogin: "2026-03-05 10:00", created_by: "Nasima Akter", managed_by: "Nasima Akter" },
  { id: "USR-014", name: "Tariqul Islam", email: "tariq.i@gov.bd", role: "Beneficiary", roleKey: "beneficiary", district: "Dhaka", district_id: 1, upazila_id: 1, status: "Active" as const, lastLogin: "2026-03-04 14:00", created_by: "Rahim Uddin", managed_by: null },
];

export const auditLog = [
  { id: "AUD-001", timestamp: "2026-03-05 11:45:23", user: "Rahim Uddin", action: "CREATE", module: "Beneficiary", details: "New registration: Habibur Rahman (NID: 1987654321)", ip: "103.12.45.67" },
  { id: "AUD-002", timestamp: "2026-03-05 11:30:10", user: "Ayesha Siddiq", action: "APPROVE", module: "Survey", details: "Approved survey SRV-003 for Nasreen Akter", ip: "103.12.45.89" },
  { id: "AUD-003", timestamp: "2026-03-05 11:15:45", user: "Dr. Rahman Khan", action: "UPDATE", module: "Configuration", details: "Updated FVS threshold from 60 to 55", ip: "103.12.45.12" },
  { id: "AUD-004", timestamp: "2026-03-05 10:30:00", user: "System Admin", action: "BACKUP", module: "System", details: "Scheduled database backup completed", ip: "10.0.0.1" },
  { id: "AUD-005", timestamp: "2026-03-05 10:15:33", user: "Fatima Begum", action: "CREATE", module: "Survey", details: "Submitted survey for Karim Hossain", ip: "103.12.46.23" },
  { id: "AUD-006", timestamp: "2026-03-05 09:45:12", user: "Shamim Ahmed", action: "VERIFY", module: "TCB", details: "OTP verification for distribution point DP-001", ip: "103.12.47.56" },
  { id: "AUD-007", timestamp: "2026-03-05 09:30:05", user: "Dr. Rahman Khan", action: "LOGIN", module: "Auth", details: "Successful login from new device", ip: "103.12.45.12" },
  { id: "AUD-008", timestamp: "2026-03-05 09:00:00", user: "System", action: "CRON", module: "Disbursement", details: "Batch creation job started for March 2026 cycle", ip: "10.0.0.1" },
  { id: "AUD-009", timestamp: "2026-03-04 22:00:45", user: "Kamal Hasan", action: "SYNC", module: "Mobile", details: "Device sync - 0 records (possible issue)", ip: "103.12.48.90" },
  { id: "AUD-010", timestamp: "2026-03-04 18:30:22", user: "Habib Rahman", action: "EXPORT", module: "Reports", details: "Exported monthly disbursement report - February 2026", ip: "103.12.45.34" },
  { id: "AUD-011", timestamp: "2026-03-04 17:45:10", user: "Rahim Uddin", action: "SYNC", module: "Mobile", details: "Device sync - 8 records uploaded", ip: "103.12.45.67" },
  { id: "AUD-012", timestamp: "2026-03-04 16:30:55", user: "Ayesha Siddiq", action: "REJECT", module: "Survey", details: "Rejected survey SRV-004: Face match below threshold (42%)", ip: "103.12.45.89" },
];

export const rbacMatrix = {
  roles: ["Super Admin", "Secretary", "Director", "DC", "UNO", "SSO", "TCB Manager", "Field Officer", "Analyst", "Beneficiary"],
  modules: [
    { name: "Dashboard - National", permissions: [true, true, true, false, false, false, false, false, true, false] },
    { name: "Dashboard - District", permissions: [true, true, true, true, true, true, false, false, true, false] },
    { name: "Beneficiary Management", permissions: [true, true, true, true, true, true, true, true, true, false] },
    { name: "Payment & Disbursement", permissions: [true, true, true, true, true, true, false, false, true, false] },
    { name: "Fraud Detection", permissions: [true, true, true, true, true, false, false, false, true, false] },
    { name: "TCB Management", permissions: [true, true, true, true, true, false, true, false, true, false] },
    { name: "Field Operations", permissions: [true, false, true, true, true, true, false, true, true, false] },
    { name: "Surveys", permissions: [true, true, true, true, true, true, false, true, true, false] },
    { name: "Grievance Management", permissions: [true, true, true, true, true, true, true, true, true, true] },
    { name: "Disaster Management", permissions: [true, true, true, true, true, false, false, false, true, false] },
    { name: "Transparency Portal", permissions: [true, true, true, true, true, true, true, false, true, true] },
    { name: "User Management", permissions: [true, false, false, false, false, false, false, false, false, false] },
    { name: "Role Management", permissions: [true, false, false, false, false, false, false, false, false, false] },
    { name: "Audit Logs", permissions: [true, true, true, true, false, false, false, false, true, false] },
    { name: "System Settings", permissions: [true, false, false, false, false, false, false, false, false, false] },
    { name: "Reports & Analytics", permissions: [true, true, true, true, true, true, true, false, true, false] },
    { name: "Beneficiary Portal", permissions: [true, false, false, false, false, false, false, false, false, true] },
    { name: "Women Empowerment", permissions: [true, true, true, true, true, true, false, false, true, true] },
    { name: "Family Score", permissions: [true, true, true, true, true, true, false, true, true, true] },
  ],
};

export const systemSettings = {
  version: "2.0.4-beta", uptime: "45 days, 12 hours", lastBackup: "2026-03-05 04:00 AM",
  paymentSchedule: { day: 10, frequency: "Monthly", cutoffDay: 5 },
  notifications: { sms: true, email: true, push: true, slaWarningHours: 6 },
  fvsThresholds: { eligible: 55, warning: 40, critical: 25 },
  fpsThresholds: { graduated: 80, improving: 60, stable: 40, declining: 20 },
};

// ============================================================
// DISASTER DATA
// ============================================================

export const activeDisasters = [
  { id: "DIS-001", name: "Sylhet Flash Flood 2026", type: "Flood" as const, level: "Emergency" as const, affectedDistricts: ["Sylhet", "Sunamganj", "Moulvibazar"], date: "2026-02-28", familiesAffected: 45000, status: "Active" as const },
  { id: "DIS-002", name: "Cyclone Warning - Bay of Bengal", type: "Cyclone" as const, level: "Warning" as const, affectedDistricts: ["Chittagong", "Cox's Bazar", "Noakhali", "Barisal"], date: "2026-03-04", familiesAffected: 0, status: "Monitoring" as const },
  { id: "DIS-003", name: "Rangpur River Erosion", type: "Flood" as const, level: "Watch" as const, affectedDistricts: ["Rangpur", "Kurigram"], date: "2026-03-01", familiesAffected: 8500, status: "Active" as const },
];

export const disasterDetail = {
  id: "DIS-001", name: "Sylhet Flash Flood 2026", type: "Flood" as const, level: "Emergency" as const,
  startDate: "2026-02-28", endDate: null, affectedArea: "Greater Sylhet Region",
  affectedDistricts: ["Sylhet", "Sunamganj", "Moulvibazar"], familiesAffected: 45000,
  emergencyPayments: { total: 180000000, disbursed: 120000000, pending: 60000000 },
  timeline: [
    { date: "2026-02-28 06:00", level: "Watch", note: "Heavy rainfall warning issued" },
    { date: "2026-02-28 14:00", level: "Warning", note: "Water levels rising above danger mark" },
    { date: "2026-03-01 02:00", level: "Emergency", note: "Flash flood confirmed, Level 3 response activated" },
    { date: "2026-03-01 08:00", level: "Emergency", note: "Emergency disbursement authorized by PMO" },
    { date: "2026-03-02 10:00", level: "Emergency", note: "45,000 families identified for emergency payments" },
    { date: "2026-03-03 14:00", level: "Emergency", note: "First batch of emergency payments processed" },
  ],
  affectedBeneficiaries: [
    { id: "BEN-501", name: "Shahidul Islam", district: "Sylhet", status: "Emergency Payment Sent", amount: 4000 },
    { id: "BEN-502", name: "Rina Begum", district: "Sunamganj", status: "Emergency Payment Sent", amount: 4000 },
    { id: "BEN-503", name: "Momin Uddin", district: "Sylhet", status: "Payment Pending", amount: 4000 },
    { id: "BEN-504", name: "Josna Akter", district: "Moulvibazar", status: "Emergency Payment Sent", amount: 4000 },
    { id: "BEN-505", name: "Babul Mia", district: "Sylhet", status: "Payment Pending", amount: 4000 },
    { id: "BEN-506", name: "Hamida Begum", district: "Sunamganj", status: "Emergency Payment Sent", amount: 4000 },
    { id: "BEN-507", name: "Rafiq Ahmed", district: "Moulvibazar", status: "Payment Failed", amount: 4000 },
    { id: "BEN-508", name: "Salim Khan", district: "Sylhet", status: "Emergency Payment Sent", amount: 4000 },
  ],
};

// ============================================================
// TRANSPARENCY DATA
// ============================================================

export const transparencyStats = { totalFamilies: 20000000, totalDisbursed: 45200000000, activePrograms: 15, districts: 64 };

export const socialPrograms = [
  { id: "PRG-001", name: "Family Card", beneficiaries: 5000000, disbursed: 12000000000, trend: "+12%" },
  { id: "PRG-002", name: "Old Age Allowance", beneficiaries: 4500000, disbursed: 10800000000, trend: "+8%" },
  { id: "PRG-003", name: "Widow Allowance", beneficiaries: 2300000, disbursed: 5520000000, trend: "+5%" },
  { id: "PRG-004", name: "Disability Allowance", beneficiaries: 1800000, disbursed: 4320000000, trend: "+15%" },
  { id: "PRG-005", name: "Maternity Allowance", beneficiaries: 900000, disbursed: 2160000000, trend: "+20%" },
  { id: "PRG-006", name: "Freedom Fighter Allowance", beneficiaries: 200000, disbursed: 2400000000, trend: "+3%" },
  { id: "PRG-007", name: "Education Stipend", beneficiaries: 3500000, disbursed: 4200000000, trend: "+10%" },
  { id: "PRG-008", name: "TCB Food Support", beneficiaries: 1500000, disbursed: 3600000000, trend: "+25%" },
  { id: "PRG-009", name: "Rural Employment", beneficiaries: 800000, disbursed: 1920000000, trend: "+7%" },
  { id: "PRG-010", name: "Climate Adaptation Fund", beneficiaries: 500000, disbursed: 1200000000, trend: "+30%" },
];

export const blockchainRecords = [
  { block: 245678, date: "2026-03-05", district: "Dhaka", amount: 45000000, hash: "0xabc123def456789...e2f1a", verified: true },
  { block: 245677, date: "2026-03-05", district: "Chittagong", amount: 32000000, hash: "0xdef789abc123456...b3c2d", verified: true },
  { block: 245676, date: "2026-03-04", district: "Rajshahi", amount: 28000000, hash: "0x456789def123abc...a4b3c", verified: true },
  { block: 245675, date: "2026-03-04", district: "Sylhet", amount: 52000000, hash: "0x789abc123def456...c5d4e", verified: true },
  { block: 245674, date: "2026-03-03", district: "Khulna", amount: 25000000, hash: "0xabc456def789123...d6e5f", verified: true },
  { block: 245673, date: "2026-03-03", district: "Barisal", amount: 18000000, hash: "0xdef123abc456789...e7f6a", verified: true },
  { block: 245672, date: "2026-03-02", district: "Rangpur", amount: 22000000, hash: "0x123def456abc789...f8a7b", verified: true },
  { block: 245671, date: "2026-03-02", district: "Mymensingh", amount: 20000000, hash: "0x456abc789def123...a9b8c", verified: true },
];

export const reportTemplates = [
  { id: "RPT-001", title: "Monthly Disbursement Report", description: "Detailed breakdown of monthly disbursements by district, program, and payment method", lastGenerated: "2026-02-28", format: "PDF" },
  { id: "RPT-002", title: "Quarterly Performance Report", description: "Comprehensive performance metrics including FVS trends, graduation rates, and program effectiveness", lastGenerated: "2025-12-31", format: "PDF" },
  { id: "RPT-003", title: "Annual Impact Assessment", description: "Year-end impact analysis with poverty reduction indicators and social outcomes", lastGenerated: "2025-12-31", format: "PDF" },
  { id: "RPT-004", title: "Custom Report Builder", description: "Build custom reports with selected metrics, date ranges, and geographic filters", lastGenerated: "-", format: "Multiple" },
];

export const districtPublicData: Record<string, {
  name: string; population: number; families: number; disbursed: number; programs: number;
  womenPercentage: number; disabilityPercentage: number; ruralPercentage: number;
  programBreakdown: Array<{ program: string; beneficiaries: number; amount: number }>;
}> = {
  dhaka: {
    name: "Dhaka", population: 14000000, families: 2400000, disbursed: 5400000000, programs: 12,
    womenPercentage: 62, disabilityPercentage: 4.5, ruralPercentage: 25,
    programBreakdown: [
      { program: "Family Card", beneficiaries: 600000, amount: 1440000000 },
      { program: "Old Age Allowance", beneficiaries: 450000, amount: 1080000000 },
      { program: "Widow Allowance", beneficiaries: 300000, amount: 720000000 },
      { program: "Education Stipend", beneficiaries: 500000, amount: 600000000 },
      { program: "TCB Food Support", beneficiaries: 350000, amount: 840000000 },
    ],
  },
  chittagong: {
    name: "Chittagong", population: 9000000, families: 1800000, disbursed: 4050000000, programs: 10,
    womenPercentage: 58, disabilityPercentage: 3.8, ruralPercentage: 45,
    programBreakdown: [
      { program: "Family Card", beneficiaries: 450000, amount: 1080000000 },
      { program: "Old Age Allowance", beneficiaries: 350000, amount: 840000000 },
      { program: "Widow Allowance", beneficiaries: 250000, amount: 600000000 },
      { program: "Education Stipend", beneficiaries: 400000, amount: 480000000 },
      { program: "TCB Food Support", beneficiaries: 200000, amount: 480000000 },
    ],
  },
};

export const drilldownData: Record<string, {
  name: string; level: string;
  stats: { families: number; disbursed: number; fraudAlerts: number; programs: number };
  children: Array<{ id: string; name: string; families: number; disbursed: number }>;
}> = {
  national: {
    name: "Bangladesh", level: "National",
    stats: { families: 20000000, disbursed: 45200000000, fraudAlerts: 12450, programs: 15 },
    children: [
      { id: "dhaka", name: "Dhaka Division", families: 5200000, disbursed: 11700000000 },
      { id: "chittagong", name: "Chittagong Division", families: 3800000, disbursed: 8550000000 },
      { id: "rajshahi", name: "Rajshahi Division", families: 2900000, disbursed: 6525000000 },
      { id: "sylhet", name: "Sylhet Division", families: 1800000, disbursed: 4050000000 },
      { id: "khulna", name: "Khulna Division", families: 2200000, disbursed: 4950000000 },
      { id: "barisal", name: "Barisal Division", families: 1500000, disbursed: 3375000000 },
      { id: "rangpur", name: "Rangpur Division", families: 1700000, disbursed: 3825000000 },
      { id: "mymensingh", name: "Mymensingh Division", families: 900000, disbursed: 2025000000 },
    ],
  },
  dhaka: {
    name: "Dhaka Division", level: "Division",
    stats: { families: 5200000, disbursed: 11700000000, fraudAlerts: 3200, programs: 15 },
    children: [
      { id: "dhaka-city", name: "Dhaka District", families: 2400000, disbursed: 5400000000 },
      { id: "gazipur", name: "Gazipur District", families: 800000, disbursed: 1800000000 },
      { id: "narayanganj", name: "Narayanganj District", families: 600000, disbursed: 1350000000 },
      { id: "tangail", name: "Tangail District", families: 500000, disbursed: 1125000000 },
      { id: "manikganj", name: "Manikganj District", families: 400000, disbursed: 900000000 },
      { id: "faridpur", name: "Faridpur District", families: 500000, disbursed: 1125000000 },
    ],
  },
  "dhaka-city": {
    name: "Dhaka District", level: "District",
    stats: { families: 2400000, disbursed: 5400000000, fraudAlerts: 1500, programs: 12 },
    children: [
      { id: "dhanmondi", name: "Dhanmondi Upazila", families: 245000, disbursed: 551250000 },
      { id: "mirpur", name: "Mirpur Upazila", families: 380000, disbursed: 855000000 },
      { id: "uttara", name: "Uttara Upazila", families: 290000, disbursed: 652500000 },
      { id: "mohammadpur", name: "Mohammadpur Upazila", families: 310000, disbursed: 697500000 },
      { id: "gulshan", name: "Gulshan Upazila", families: 180000, disbursed: 405000000 },
    ],
  },
  dhanmondi: {
    name: "Dhanmondi Upazila", level: "Upazila",
    stats: { families: 245000, disbursed: 551250000, fraudAlerts: 28, programs: 8 },
    children: [
      { id: "ward-1", name: "Ward 1", families: 15000, disbursed: 33750000 },
      { id: "ward-2", name: "Ward 2", families: 18000, disbursed: 40500000 },
      { id: "ward-3", name: "Ward 3", families: 22000, disbursed: 49500000 },
      { id: "ward-4", name: "Ward 4", families: 12000, disbursed: 27000000 },
      { id: "ward-5", name: "Ward 5", families: 20000, disbursed: 45000000 },
    ],
  },
};

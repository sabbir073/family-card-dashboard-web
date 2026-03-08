export interface NationalStats {
  totalFamilies: number;
  totalBeneficiaries: number;
  activeBeneficiaries: number;
  totalDisbursed: number;
  monthlyDisbursement: number;
  yearlyDisbursement: number;
  fraudDetected: number;
  pendingApplications: number;
  coverageRate: number;
  fraudRate: number;
  totalPrograms: number;
  totalFieldOfficers: number;
  activeFieldOfficers: number;
  totalGrievances: number;
  resolvedGrievances: number;
  tcbDistributionPoints: number;
}

export const nationalStats: NationalStats = {
  totalFamilies: 20450000,
  totalBeneficiaries: 15230000,
  activeBeneficiaries: 14850000,
  totalDisbursed: 4520000000000, // ৳4.52 trillion (display as ৳45.2B in shortened form)
  monthlyDisbursement: 378000000000,
  yearlyDisbursement: 4520000000000,
  fraudDetected: 12450,
  pendingApplications: 345000,
  coverageRate: 74.5,
  fraudRate: 0.082,
  totalPrograms: 23,
  totalFieldOfficers: 18500,
  activeFieldOfficers: 17200,
  totalGrievances: 89000,
  resolvedGrievances: 72000,
  tcbDistributionPoints: 4200,
};

export interface DivisionStats {
  name_bn: string;
  name_en: string;
  beneficiaries: number;
  disbursed: number;
  fraudCases: number;
  coverageRate: number;
}

export const divisionStats: DivisionStats[] = [
  { name_bn: "ঢাকা", name_en: "Dhaka", beneficiaries: 3250000, disbursed: 985000000000, fraudCases: 2340, coverageRate: 68.2 },
  { name_bn: "চট্টগ্রাম", name_en: "Chattogram", beneficiaries: 2890000, disbursed: 875000000000, fraudCases: 1980, coverageRate: 72.5 },
  { name_bn: "রাজশাহী", name_en: "Rajshahi", beneficiaries: 2150000, disbursed: 650000000000, fraudCases: 1650, coverageRate: 78.3 },
  { name_bn: "খুলনা", name_en: "Khulna", beneficiaries: 1850000, disbursed: 560000000000, fraudCases: 1420, coverageRate: 76.1 },
  { name_bn: "বরিশাল", name_en: "Barishal", beneficiaries: 1320000, disbursed: 400000000000, fraudCases: 1180, coverageRate: 80.4 },
  { name_bn: "সিলেট", name_en: "Sylhet", beneficiaries: 1180000, disbursed: 357000000000, fraudCases: 1350, coverageRate: 71.8 },
  { name_bn: "রংপুর", name_en: "Rangpur", beneficiaries: 1850000, disbursed: 560000000000, fraudCases: 1530, coverageRate: 82.6 },
  { name_bn: "ময়মনসিংহ", name_en: "Mymensingh", beneficiaries: 740000, disbursed: 224000000000, fraudCases: 1000, coverageRate: 75.9 },
];

export interface MonthlyTrend {
  month_bn: string;
  month_en: string;
  disbursed: number;
  beneficiaries: number;
  fraudCases: number;
}

export const monthlyTrends: MonthlyTrend[] = [
  { month_bn: "জুলাই ২০২৫", month_en: "Jul 2025", disbursed: 352000000000, beneficiaries: 14200000, fraudCases: 980 },
  { month_bn: "আগস্ট ২০২৫", month_en: "Aug 2025", disbursed: 358000000000, beneficiaries: 14350000, fraudCases: 1020 },
  { month_bn: "সেপ্টেম্বর ২০২৫", month_en: "Sep 2025", disbursed: 361000000000, beneficiaries: 14480000, fraudCases: 1050 },
  { month_bn: "অক্টোবর ২০২৫", month_en: "Oct 2025", disbursed: 365000000000, beneficiaries: 14550000, fraudCases: 990 },
  { month_bn: "নভেম্বর ২০২৫", month_en: "Nov 2025", disbursed: 370000000000, beneficiaries: 14620000, fraudCases: 1100 },
  { month_bn: "ডিসেম্বর ২০২৫", month_en: "Dec 2025", disbursed: 373000000000, beneficiaries: 14700000, fraudCases: 1070 },
  { month_bn: "জানুয়ারি ২০২৬", month_en: "Jan 2026", disbursed: 375000000000, beneficiaries: 14780000, fraudCases: 1030 },
  { month_bn: "ফেব্রুয়ারি ২০২৬", month_en: "Feb 2026", disbursed: 378000000000, beneficiaries: 14850000, fraudCases: 1210 },
];

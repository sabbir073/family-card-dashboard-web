/**
 * Central re-export for all mock data.
 * Import from '@/lib/mock-data' instead of individual files.
 */

export { nationalStats, divisionStats, monthlyTrends } from "./stats";
export type { NationalStats, DivisionStats, MonthlyTrend } from "./stats";

export { beneficiaries } from "./beneficiaries";
export type { Beneficiary } from "./beneficiaries";

export { payments } from "./payments";
export type { Payment } from "./payments";

export { fraudAlerts } from "./fraud-alerts";
export type { FraudAlert } from "./fraud-alerts";

export { tcbInventory, tcbDistributions, tcbReconciliations } from "./tcb";
export type {
  TcbInventoryItem,
  TcbDistribution,
  TcbReconciliation,
} from "./tcb";

export { disasters } from "./disasters";
export type { Disaster } from "./disasters";

export { grievances } from "./grievances";
export type { Grievance } from "./grievances";

export { fieldOfficers } from "./field-officers";
export type { FieldOfficer } from "./field-officers";

export { surveys } from "./surveys";
export type { Survey } from "./surveys";

export { districts, divisions, getDistrictsByDivision } from "./districts";
export type { District } from "./districts";

export { programs } from "./programs";
export type { SocialProgram } from "./programs";

// Page-specific extended mock data
export {
  monthlyDisbursementTrend,
  recentFraudAlerts,
  griScoreByDistrict,
  districtStats,
  surveyQueue,
  beneficiaryList,
  beneficiaryProfile,
  disbursementCycle,
  grievanceList,
  fieldOfficerList,
  tcbInventoryData,
  tcbDistributionPoints,
  tcbDistributionEvents,
  otpVerificationLog,
  tcbReconciliationData,
  fieldOfficerDashboard,
  fieldOfficerTasks,
  fieldOfficerProfile,
  beneficiaryPortal,
  womenEmpowerment,
  users,
  auditLog,
  rbacMatrix,
  systemSettings,
  activeDisasters,
  disasterDetail,
  transparencyStats,
  socialPrograms,
  blockchainRecords,
  reportTemplates,
  districtPublicData,
  drilldownData,
} from "./pages-data";

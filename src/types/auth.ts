export type UserRole = 'farmer' | 'expert' | 'admin';

export type ExpertApprovalStatus = 'approved' | 'pending_approval' | 'rejected';

export interface ExpertProfile {
  id: string;
  name: string;
  email: string;
  role: 'expert';
  title: string; // e.g. "Senior Plant Pathologist"
  institution: string; // e.g. "PAU Ludhiana" / "ICAR-CICR Nagpur"
  state: string;
  district: string;
  specialization: string[];
  licenseId: string;
  approvalStatus: ExpertApprovalStatus;
  approvedAt?: string;
  approvedBy?: string;
  avatarUrl?: string;
  activeComplaintsCount: number;
  resolvedComplaintsCount: number;
}

export interface FarmerProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: 'farmer';
  state: string;
  district: string;
  preferredLanguage: string;
  cropsGrown: string[];
}

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin';
  organization: string;
}

export type CurrentUser =
  | { role: 'farmer'; profile: FarmerProfile }
  | { role: 'expert'; profile: ExpertProfile }
  | { role: 'admin'; profile: AdminProfile };

export interface FarmerNotification {
  id: string;
  complaintId: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  expertName?: string;
  statusUpdate?: string;
}

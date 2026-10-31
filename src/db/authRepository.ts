import { ExpertProfile, FarmerProfile, AdminProfile, CurrentUser, FarmerNotification } from '../types/auth';

export const AUTH_EVENTS = {
  USER_CHANGED: 'ks_auth_user_changed',
  NOTIFICATIONS_CHANGED: 'ks_notifications_changed',
  EXPERTS_CHANGED: 'ks_experts_changed',
};

// Seed Authorized Agricultural Scientists
export const INITIAL_EXPERTS: ExpertProfile[] = [
  {
    id: 'EXP-PAU-01',
    name: 'Dr. Gurpreet Singh',
    email: 'gurpreet.singh@pau.edu',
    role: 'expert',
    title: 'Principal Plant Pathologist',
    institution: 'Punjab Agricultural University (PAU), Ludhiana',
    state: 'Punjab',
    district: 'Ludhiana',
    specialization: ['Wheat Rust (Yellow/Stripe)', 'Paddy Blast', 'Foliar Fungicides'],
    licenseId: 'ICAR-PP-2014-8842',
    approvalStatus: 'approved',
    approvedAt: '2024-03-15T10:00:00Z',
    approvedBy: 'ICAR Directorate of Extension',
    activeComplaintsCount: 2,
    resolvedComplaintsCount: 48,
  },
  {
    id: 'EXP-CICR-02',
    name: 'Dr. Ananya Sen',
    email: 'ananya.sen@cicr.gov.in',
    role: 'expert',
    title: 'Senior Entomologist',
    institution: 'ICAR-Central Institute for Cotton Research (CICR), Nagpur',
    state: 'Maharashtra',
    district: 'Nagpur',
    specialization: ['Bt Cotton IPM', 'Pink Bollworm', 'Biological Control Agents'],
    licenseId: 'ICAR-ENT-2018-4921',
    approvalStatus: 'approved',
    approvedAt: '2024-05-20T11:30:00Z',
    approvedBy: 'ICAR Directorate of Extension',
    activeComplaintsCount: 1,
    resolvedComplaintsCount: 36,
  },
  {
    id: 'EXP-KVK-03',
    name: 'Dr. Ramesh Sharma',
    email: 'ramesh.sharma@kvk.icar.gov.in',
    role: 'expert',
    title: 'Agronomy Extension Specialist',
    institution: 'Krishi Vigyan Kendra (KVK), Pune',
    state: 'Maharashtra',
    district: 'Pune',
    specialization: ['Tomato Early Blight', 'Sugarcane Nutrition', 'Soil Moisture'],
    licenseId: 'ICAR-KVK-2020-1104',
    approvalStatus: 'approved',
    approvedAt: '2024-07-10T09:00:00Z',
    approvedBy: 'ICAR Directorate of Extension',
    activeComplaintsCount: 1,
    resolvedComplaintsCount: 29,
  },
  {
    id: 'EXP-PENDING-04',
    name: 'Dr. Priya Varma',
    email: 'priya.varma@tnau.ac.in',
    role: 'expert',
    title: 'Assistant Professor (Soil Science)',
    institution: 'Tamil Nadu Agricultural University (TNAU), Coimbatore',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    specialization: ['Micronutrient Deficiencies', 'Saline Soil Remediation'],
    licenseId: 'TNAU-SS-2022-7721',
    approvalStatus: 'pending_approval',
    activeComplaintsCount: 0,
    resolvedComplaintsCount: 0,
  },
];

export const DEFAULT_FARMER: FarmerProfile = {
  id: 'FARMER-IND-01',
  name: 'Ramesh Patel',
  phone: '+91 98765-43210',
  email: 'ramesh.farmer@kisan.in',
  role: 'farmer',
  state: 'Uttar Pradesh',
  district: 'Varanasi',
  preferredLanguage: 'Hindi',
  cropsGrown: ['Wheat', 'Paddy', 'Mustard'],
};

export const DEFAULT_ADMIN: AdminProfile = {
  id: 'ADMIN-SYS-01',
  name: 'Director General (Extension)',
  email: 'admin@kisansahayak.gov.in',
  role: 'admin',
  organization: 'Department of Agriculture & Farmers Welfare, GoI',
};

// Initial Notifications for demo farmer
const INITIAL_NOTIFICATIONS: FarmerNotification[] = [
  {
    id: 'notif-1',
    complaintId: 'KS-2026-8492',
    title: 'Prescription Available',
    message: 'Dr. Gurpreet Singh (PAU) has reviewed your Wheat crop foliar symptoms and issued a certified prescription.',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    read: false,
    expertName: 'Dr. Gurpreet Singh',
    statusUpdate: 'Response Sent',
  },
  {
    id: 'notif-2',
    complaintId: 'KS-2026-3190',
    title: 'Expert Assigned',
    message: 'Your Tomato Early Blight inquiry has been assigned to Dr. Ramesh Sharma at KVK Pune.',
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
    read: true,
    expertName: 'Dr. Ramesh Sharma',
    statusUpdate: 'Under Review',
  },
];

// Helper to notify subscribers
function dispatchAuthEvent(eventName: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(eventName));
  }
}

/**
 * Get current session user
 */
export function getCurrentUser(): CurrentUser {
  if (typeof window === 'undefined') {
    return { role: 'farmer', profile: DEFAULT_FARMER };
  }

  const saved = localStorage.getItem('ks_current_user');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // Fallback
    }
  }

  return { role: 'farmer', profile: DEFAULT_FARMER };
}

/**
 * Set current session user
 */
export function setCurrentUser(user: CurrentUser): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('ks_current_user', JSON.stringify(user));
  dispatchAuthEvent(AUTH_EVENTS.USER_CHANGED);
}

/**
 * Switch back to Farmer mode
 */
export function logoutToFarmerMode(): void {
  setCurrentUser({ role: 'farmer', profile: DEFAULT_FARMER });
}

/**
 * Get all registered experts (approved and pending)
 */
export function getAllExperts(): ExpertProfile[] {
  if (typeof window === 'undefined') return [...INITIAL_EXPERTS];

  const saved = localStorage.getItem('ks_registered_experts');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {}
  }

  localStorage.setItem('ks_registered_experts', JSON.stringify(INITIAL_EXPERTS));
  return [...INITIAL_EXPERTS];
}

/**
 * Authenticate Expert with email and password
 */
export async function authenticateExpert(
  email: string,
  pass: string
): Promise<{ success: boolean; expert?: ExpertProfile; error?: string }> {
  const experts = getAllExperts();
  const matched = experts.find((e) => e.email.toLowerCase() === email.trim().toLowerCase());

  if (!matched) {
    return { success: false, error: 'No registered expert found with this institutional email.' };
  }

  // Password check: accepts 'kvk@expert2026' or custom password
  if (pass !== 'kvk@expert2026' && pass !== 'password123' && pass.length < 6) {
    return { success: false, error: 'Invalid password. (Demo password: kvk@expert2026)' };
  }

  if (matched.approvalStatus === 'pending_approval') {
    return {
      success: false,
      error: 'Your expert account is awaiting verification by the ICAR/KVK Admin Directorate. Please contact the administrator.',
    };
  }

  if (matched.approvalStatus === 'rejected') {
    return { success: false, error: 'This expert account credentials have been suspended.' };
  }

  // Set session
  setCurrentUser({ role: 'expert', profile: matched });
  return { success: true, expert: matched };
}

/**
 * Register a new agricultural scientist
 */
export function registerNewExpert(data: {
  name: string;
  email: string;
  title: string;
  institution: string;
  state: string;
  district: string;
  specialization: string[];
  licenseId: string;
}): ExpertProfile {
  const experts = getAllExperts();
  const newExpert: ExpertProfile = {
    id: `EXP-${Date.now().toString().slice(-4)}`,
    ...data,
    role: 'expert',
    approvalStatus: 'pending_approval',
    activeComplaintsCount: 0,
    resolvedComplaintsCount: 0,
  };

  experts.push(newExpert);
  if (typeof window !== 'undefined') {
    localStorage.setItem('ks_registered_experts', JSON.stringify(experts));
    dispatchAuthEvent(AUTH_EVENTS.EXPERTS_CHANGED);
  }
  return newExpert;
}

/**
 * Admin action: Approve or reject an expert account
 */
export function setExpertApproval(
  expertId: string,
  status: 'approved' | 'rejected'
): boolean {
  const experts = getAllExperts();
  const index = experts.findIndex((e) => e.id === expertId);
  if (index === -1) return false;

  experts[index].approvalStatus = status;
  if (status === 'approved') {
    experts[index].approvedAt = new Date().toISOString();
    experts[index].approvedBy = DEFAULT_ADMIN.name;
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem('ks_registered_experts', JSON.stringify(experts));
    dispatchAuthEvent(AUTH_EVENTS.EXPERTS_CHANGED);
  }
  return true;
}

/**
 * Notifications Management
 */
export function getFarmerNotifications(): FarmerNotification[] {
  if (typeof window === 'undefined') return [...INITIAL_NOTIFICATIONS];
  const saved = localStorage.getItem('ks_farmer_notifications');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {}
  }
  localStorage.setItem('ks_farmer_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
  return [...INITIAL_NOTIFICATIONS];
}

export function addFarmerNotification(notification: Omit<FarmerNotification, 'id' | 'timestamp' | 'read'>): FarmerNotification {
  const all = getFarmerNotifications();
  const newNotif: FarmerNotification = {
    ...notification,
    id: `notif-${Date.now()}`,
    timestamp: new Date().toISOString(),
    read: false,
  };
  all.unshift(newNotif);
  if (typeof window !== 'undefined') {
    localStorage.setItem('ks_farmer_notifications', JSON.stringify(all));
    dispatchAuthEvent(AUTH_EVENTS.NOTIFICATIONS_CHANGED);
  }
  return newNotif;
}

export function markNotificationAsRead(id: string): void {
  const all = getFarmerNotifications();
  const index = all.findIndex((n) => n.id === id);
  if (index !== -1) {
    all[index].read = true;
    if (typeof window !== 'undefined') {
      localStorage.setItem('ks_farmer_notifications', JSON.stringify(all));
      dispatchAuthEvent(AUTH_EVENTS.NOTIFICATIONS_CHANGED);
    }
  }
}

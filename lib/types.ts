export type DoctorStatus =
  | "new"
  | "reviewed"
  | "matched"
  | "placed"
  | "not_a_fit"
  | "archived";

export type HospitalStatus =
  | "new"
  | "reviewed"
  | "active"
  | "filled"
  | "archived";

export type RoleStatus = "draft" | "live" | "paused" | "filled" | "archived";

export type MohStatus =
  | "licensed_kuwait"
  | "licensed_saudi"
  | "licensed_uae"
  | "licensed_qatar"
  | "licensed_bahrain"
  | "licensed_oman"
  | "eligible"
  | "not_yet";

export type UrgencyLevel =
  | "urgent"
  | "1_3_months"
  | "3_6_months"
  | "building_bench";

export type CountryCode =
  | "kuwait"
  | "saudi"
  | "uae"
  | "qatar"
  | "bahrain"
  | "oman"
  | "other";

export type Experience = "<2" | "2_5" | "5_10" | "10+";

export interface Doctor {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  email: string;
  phone: string;
  country: CountryCode;
  specialty: string;
  experience: Experience | string;
  moh_status: MohStatus;
  languages: string;
  preferred_locations: string | null;
  notes: string | null;
  status: DoctorStatus;
  source: string | null;
  internal_notes: string | null;
  cv_url: string | null;
  matched_role_id: string | null;
}

export interface Hospital {
  id: string;
  created_at: string;
  updated_at: string;
  contact_name: string;
  contact_role: string | null;
  company_name: string;
  email: string;
  phone: string;
  country: CountryCode;
  specialty_needed: string;
  urgency: UrgencyLevel;
  budget: string | null;
  role_description: string;
  confidential: boolean;
  status: HospitalStatus;
  internal_notes: string | null;
}

export interface Role {
  id: string;
  created_at: string;
  updated_at: string;
  slug: string;
  title: string;
  specialty: string;
  city: string;
  country: CountryCode;
  short_description: string;
  full_description: string | null;
  is_confidential: boolean;
  display_company: string | null;
  is_featured: boolean;
  status: RoleStatus;
  hospital_id: string | null;
  display_order: number;
}

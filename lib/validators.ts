import { z } from "zod";

export const doctorSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(6).max(30),
  country: z.enum([
    "kuwait",
    "saudi",
    "uae",
    "qatar",
    "bahrain",
    "oman",
    "other",
  ]),
  specialty: z.string().min(2).max(100),
  experience: z.string(),
  moh_status: z.enum([
    "licensed_kuwait",
    "licensed_saudi",
    "licensed_uae",
    "licensed_qatar",
    "licensed_bahrain",
    "licensed_oman",
    "eligible",
    "not_yet",
  ]),
  languages: z.string(),
  preferred_locations: z.string().optional().nullable(),
  notes: z.string().max(2000).optional().nullable(),
  cv_url: z.string().optional().nullable(),
});

export type DoctorInput = z.infer<typeof doctorSchema>;

export const hospitalSchema = z.object({
  contact_name: z.string().min(2).max(100),
  contact_role: z.string().optional().nullable(),
  company_name: z.string().min(2).max(200),
  email: z.string().email(),
  phone: z.string().min(6).max(30),
  country: z.enum(["kuwait", "saudi", "uae", "qatar", "bahrain", "oman"]),
  specialty_needed: z.string().min(2).max(100),
  urgency: z.enum(["urgent", "1_3_months", "3_6_months", "building_bench"]),
  budget: z.string().optional().nullable(),
  role_description: z.string().min(10).max(3000),
  confidential: z.boolean().default(false),
});

export type HospitalInput = z.infer<typeof hospitalSchema>;

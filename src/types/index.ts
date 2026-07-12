import type { WAITLIST_STATUS } from "@/lib/constants";

export type WaitlistStatus = (typeof WAITLIST_STATUS)[keyof typeof WAITLIST_STATUS];

export interface WaitlistEntry {
  id: string;
  email: string;
  name: string;
  company: string | null;
  status: WaitlistStatus;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}

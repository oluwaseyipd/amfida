export type UserRole = "student" | "agent" | "admin";

export type AgentVerificationStatus =
  | "unverified"
  | "pending"
  | "verified"
  | "rejected";

export type ListingStatus = "draft" | "pending" | "approved" | "rejected";

export type BookingStatus =
  | "requested"
  | "accepted"
  | "declined"
  | "held"
  | "disputed"
  | "released"
  | "refunded";

export interface AgentSummary {
  id: string;
  full_name: string;
  agency_name: string | null;
  verification_status: AgentVerificationStatus;
  areas_covered: string[];
}

export interface AgentProfile extends AgentSummary {
  email: string;
  phone: string;
  verification_rejection_reason: string | null;
  submitted_documents: string[];
}

export interface Listing {
  id: string;
  agent_id: string;
  title: string;
  description: string;
  area: string;
  address: string;
  university: string;
  distance_minutes: number;
  rent_kobo: number;
  caution_fee_kobo: number;
  agency_fee_kobo: number;
  inspection_fee_kobo: number;
  amenities: string[];
  house_rules: string[];
  cover_image_url: string | null;
  cover_image_alt: string;
  gallery_urls: string[];
  video_url: string | null;
  status: ListingStatus;
  rejection_reason: string | null;
  agent: AgentSummary;
  created_at: string;
}

export interface Booking {
  id: string;
  listing_id: string;
  student_id: string;
  agent_id: string;
  status: BookingStatus;
  inspection_fee_kobo: number;
  requested_date: string;
  note: string | null;
  reason: string | null;
  created_at: string;
  updated_at: string;
}

export interface BookingWithDetails extends Booking {
  listing: Listing;
}

export interface DisputeCase {
  id: string;
  booking: BookingWithDetails;
  student_name: string;
  evidence_items: string[];
  opened_at: string;
  resolution_note: string | null;
}

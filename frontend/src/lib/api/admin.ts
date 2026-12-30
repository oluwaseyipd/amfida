import {
  mockAdminAgents,
  mockDisputeCases,
  mockListings,
} from "@/lib/mock-data";
import type { AgentProfile, DisputeCase, Listing } from "@/lib/types";

export async function getAdminAgents(): Promise<AgentProfile[]> {
  return [...mockAdminAgents];
}

export async function getAdminListings(): Promise<Listing[]> {
  return [...mockListings];
}

export async function getAdminDisputes(): Promise<DisputeCase[]> {
  return [...mockDisputeCases];
}

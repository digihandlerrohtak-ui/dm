import { Role } from "@/types/roles";

export function requireRole(currentRole: Role | undefined, allowed: Role[]) {
  if (!currentRole || !allowed.includes(currentRole)) {
    throw new Error("Forbidden");
  }
}

export function canManageListing(role: Role, ownerId: string, currentUserId: string) {
  if (role === "ADMIN") return true;
  return role === "LISTER" && ownerId === currentUserId;
}


export type UserRole = "USER" | "ADMIN";

export function hasRole(
  userRole: UserRole | undefined,
  requiredRole: UserRole,
): boolean {
  if (!userRole) {
    return false;
  }

  if (requiredRole === "USER") {
    return userRole === "USER" || userRole === "ADMIN";
  }

  return userRole === "ADMIN";
}

export function canManagePost(
  userId: string | undefined,
  authorId: string,
  userRole: UserRole | undefined,
): boolean {
  if (!userId || !userRole) {
    return false;
  }

  return userRole === "ADMIN" || userId === authorId;
}

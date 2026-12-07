export interface CorporateRole {
  /** Role ID */
  id: number;
  /** Role type */
  type: string;
  /** Role name */
  name: string;
  /** Role priority level */
  priority: number;
  /** Display label for the role */
  label: string;
  /** Detailed description of role capabilities */
  description: string;
}

/**
 * Get corporate roles (response).
 * @see https://developers.tiket.com/#tag/Roles/operation/getCorporateRoles
 */
export interface CorporateRolesResponse {
  success: boolean;
  data: CorporateRole[];
  metadata: Record<string, unknown> | null;
}

export interface OrganizationRole {
  /** Role ID */
  id: number;
  /** Role type */
  type: string;
  /** Role name */
  name: string;
  /** Role priority level */
  priority: number;
  /** Display label for the role */
  label: string;
  /** Detailed description of role capabilities */
  description: string;
}

/**
 * Get organization roles (response).
 * @see https://developers.tiket.com/#tag/Roles/operation/getOrganizationRoles
 */
export interface OrganizationRolesResponse {
  success: boolean;
  data: OrganizationRole[];
  metadata: Record<string, unknown> | null;
}

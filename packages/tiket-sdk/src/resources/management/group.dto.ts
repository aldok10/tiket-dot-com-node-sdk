import type {
  EmployeeAssignment,
  EmployeeUnassignment,
} from '@aldok10/tiket-sdk/resources/management/employee.dto';

export interface AssignEmployeesToGroupData {
  /** Success message */
  message: string;
}

export interface AssignEmployeesToGroupRequest {
  /** Query type to identify the group (id or partnerId) */
  queryType: 'id' | 'partnerId';
  /** Key type to identify employees (id or partnerId) */
  employeeKey: 'id' | 'partnerId';
  /** Array of employees to assign to the group */
  employees: EmployeeAssignment[];
}

/**
 * Assign employees to group (response).
 * @see https://developers.tiket.com/#tag/Groups/operation/assignEmployeesToGroup
 */
export interface AssignEmployeesToGroupResponse {
  success: boolean;
  data: AssignEmployeesToGroupData;
  metadata: null;
}

export interface CreateEmployeeGroup {
  /** Group ID */
  id: string;
  /** Role ID in group */
  roleId: number;
}

/**
 * Create group (response).
 * @see https://developers.tiket.com/#tag/Groups/operation/createGroup
 */
export interface CreateGroupResponse {
  success: boolean;
  data: CreatedGroup;
  metadata: null;
}

export interface CreatedGroup {
  /** Group ID */
  id: number;
  /** Partner group ID */
  partnerId: string;
  /** Group name */
  name: string;
}

export interface DeleteGroupData {
  /** Success message */
  message: string;
}

export interface DeleteGroupRequest {
  /** Query type for deletion (id or partnerId) */
  queryType: 'id' | 'partnerId';
}

/**
 * Delete group (response).
 * @see https://developers.tiket.com/#tag/Groups/operation/deleteGroup
 */
export interface DeleteGroupResponse {
  success: boolean;
  data: DeleteGroupData;
  metadata: null;
}

export interface Group {
  /** Group ID */
  id: number;
  /** Group name */
  name: string;
  /** Partner group ID */
  partnerId: string;
  /** Group head information */
  head: GroupHead;
  /** Number of employees in the group */
  employeeCount: number;
  /** Creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

export interface GroupDetail {
  /** Group ID */
  id: number;
  /** Partner group ID */
  partnerId: string;
  /** Group name */
  name: string;
  /** List of employees in the group */
  employees: GroupEmployee[];
  /** Creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

/**
 * Get group detail (response).
 * @see https://developers.tiket.com/#tag/Groups/operation/getGroupDetails
 */
export interface GroupDetailResponse {
  success: boolean;
  data: GroupDetail;
  metadata: null;
}

export interface GroupEmployee {
  /** Employee ID */
  id: number;
  /** Employee name */
  name: string;
  /** Partner employee ID */
  partnerId: string;
  /** Employee email */
  email: string;
  /** Role ID */
  roleId: number;
  /** Role name */
  roleName: string;
  /** Creation timestamp */
  createdAt: string;
}

export interface GroupErrorDetail {
  /** Error code */
  code: string;
  /** Error detail message */
  detail: string;
}

export interface GroupErrorResponse {
  success: boolean;
  /** Error message */
  message: string;
  error: GroupErrorDetail;
}

export interface GroupHead {
  /** Employee ID */
  id: number;
  /** Employee name */
  name: string;
  /** Partner employee ID */
  partnerId: string;
  /** Employee email */
  email: string;
}

export interface GroupMetadata {
  /** Current page number */
  page: number;
  /** Number of items per page */
  size: number;
  /** Maximum page number */
  max_page: number;
  /** Total number of groups */
  total_count: number;
}

/**
 * Get groups list (response).
 * @see https://developers.tiket.com/#tag/Groups/operation/getGroups
 */
export interface GroupsResponse {
  success: boolean;
  data: Group[];
  metadata: GroupMetadata;
}

export interface UnassignEmployeesFromGroupData {
  /** Success message */
  message: string;
}

export interface UnassignEmployeesFromGroupRequest {
  /** Query type to identify the group (id or partnerId) */
  queryType: 'id' | 'partnerId';
  /** Key type to identify employees (id or partnerId) */
  employeeKey: 'id' | 'partnerId';
  /** Array of employees to unassign from the group */
  employees: EmployeeUnassignment[];
}

/**
 * Unassign employees from group (response).
 * @see https://developers.tiket.com/#tag/Groups/operation/unassignEmployeesFromGroup
 */
export interface UnassignEmployeesFromGroupResponse {
  success: boolean;
  data: UnassignEmployeesFromGroupData;
  metadata: null;
}

export interface UpdateEmployeeGroup {
  /** Group ID */
  id: string;
  /** Role ID in group */
  roleId: number;
}

/**
 * Update group (response).
 * @see https://developers.tiket.com/#tag/Groups/operation/updateGroup
 */
export interface UpdateGroupResponse {
  success: boolean;
  data: UpdatedGroup;
  metadata: null;
}

export interface UpdatedGroup {
  /** Group ID */
  id: number;
  /** Partner group ID */
  partnerId: string;
  /** Updated group name */
  name: string;
}

/**
 * Create group (request body).
 * @see https://developers.tiket.com/#tag/Groups/operation/createGroup
 */
export interface CreateGroupRequest {
  partnerId?: string;
  name: string;
  [key: string]: unknown;
}

/**
 * Update group (request body).
 * @see https://developers.tiket.com/#tag/Groups/operation/updateGroup
 */
export interface UpdateGroupRequest {
  partnerId?: string;
  name?: string;
  [key: string]: unknown;
}

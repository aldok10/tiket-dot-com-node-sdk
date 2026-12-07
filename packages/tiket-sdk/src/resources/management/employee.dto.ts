import type { PaginationMeta, PaginationParams } from '@aldok10/tiket-sdk/resources/common.dto';
import type { EmployeeDepartment } from '@aldok10/tiket-sdk/resources/management/department.dto';

export interface CreateEmployee {
  /** Employee ID */
  id: number;
  /** Employee name */
  name: string;
  /** Partner employee ID */
  partnerId: string;
  /** Employee email */
  email: string;
  /** Employee phone number */
  phoneNumber: string;
  /** Active status */
  active: boolean;
  /** Employee status */
  status: 'registered' | 'waiting_for_registration' | 'expired';
  /** Role ID */
  roleId: number;
  /** Creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

/**
 * Create employee (response).
 * @see https://developers.tiket.com/#tag/Employees/operation/createEmployee
 */
export interface CreateEmployeeResponse {
  success: boolean;
  data: CreateEmployee;
  metadata: null;
}

export interface DeleteEmployeeData {
  /** Success message */
  message: string;
}

export interface DeleteEmployeeRequest {
  /** Query type to identify the employee (id, email, or partner_id) */
  queryType: 'id' | 'email' | 'partner_id';
}

/**
 * Delete employee (response).
 * @see https://developers.tiket.com/#tag/Employees/operation/deleteEmployee
 */
export interface DeleteEmployeeResponse {
  success: boolean;
  data: DeleteEmployeeData;
  metadata: null;
}

export interface Employee {
  /** Employee ID */
  id: number;
  /** Employee name */
  name: string;
  /** Partner employee ID */
  partnerId: string;
  /** Employee email */
  email: string;
  /** Employee phone number */
  phoneNumber: string;
  /** Active status */
  active: boolean;
  /** Employee status */
  status: 'registered' | 'waiting_for_registration' | 'expired';
  /** Role ID */
  roleId: number;
  /** Role name */
  roleName: string;
  /** Department information (null if no department) */
  department: EmployeeDepartment | null;
  /** Creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

export interface EmployeeAssignment {
  /** Employee ID */
  id: string;
  /** Role ID for the employee in the group */
  roleId: number;
}

export interface EmployeeDetail {
  /** Employee ID */
  id: number;
  /** Employee name */
  name: string;
  /** Partner employee ID */
  partnerId: string;
  /** Employee email */
  email: string;
  /** Employee phone number */
  phoneNumber: string;
  /** Active status */
  active: boolean;
  /** Employee status */
  status: 'registered' | 'waiting_for_registration' | 'expired';
  /** Role ID */
  roleId: number;
  /** Role name */
  roleName: string;
  /** Department information (null if no department) */
  department: EmployeeDepartment | null;
  /** List of groups employee belongs to */
  groups: EmployeeGroup[];
  /** Travel policy information (null if no policy) */
  travelPolicy: null;
  /** Creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

/**
 * Get employee detail (response).
 * @see https://developers.tiket.com/#tag/Employees/operation/getEmployeeDetail
 */
export interface EmployeeDetailResponse {
  success: boolean;
  data: EmployeeDetail;
  metadata: null;
}

export interface EmployeeGroup {
  /** Group ID */
  id: number;
  /** Group name */
  name: string;
  /** Partner group ID */
  partnerId: string;
  /** Role ID in group */
  roleId: number;
  /** Role name in group */
  roleName: string;
}

export interface EmployeeUnassignment {
  /** Employee ID */
  id: string;
}

/**
 * Get list of employees (response).
 * @see https://developers.tiket.com/#tag/Employees/operation/getEmployees
 */
export interface Employees {
  success: boolean;
  data: Employee[];
  metadata: PaginationMeta;
}

export interface ResendRegistrationLinkRequest {
  /** Query type to identify the employee (id, email, or partner_id) */
  queryType: 'id' | 'email' | 'partner_id';
  /** Force to generate new registration link even if not expired (default: false) */
  force?: boolean;
}

/**
 * Resend registration link (response).
 * @see https://developers.tiket.com/#tag/Employees/operation/resendRegistrationLink
 */
export interface ResendRegistrationLinkResponse {
  /** Indicates if the operation was successful */
  success: boolean;
  /** Additional metadata (always null for this endpoint) */
  metadata: null;
}

/**
 * Update employee (response).
 * @see https://developers.tiket.com/#tag/Employees/operation/updateEmployee
 */
export interface UpdateEmployeeResponse {
  success: boolean;
  data: CreateEmployee;
  metadata: null;
}

/**
 * Get list of employees (query params).
 * @see https://developers.tiket.com/#tag/Employees/operation/getEmployees
 */
export interface EmployeeQuery extends PaginationParams {
  search?: string;
  [key: string]: unknown;
}

/**
 * Create a new employee (request body).
 * @see https://developers.tiket.com/#tag/Employees/operation/createEmployee
 */
export interface CreateEmployeeRequest {
  partnerId?: string;
  fullName: string;
  email: string;
  phone?: string;
  role?: string;
  organizationRole?: string;
  departments?: Array<{ id: string | number; name?: string }>;
  groups?: Array<{ id: string | number; name?: string }>;
  [key: string]: unknown;
}

/**
 * Update an existing employee (request body).
 * @see https://developers.tiket.com/#tag/Employees/operation/updateEmployee
 */
export interface UpdateEmployeeRequest extends Partial<CreateEmployeeRequest> {}

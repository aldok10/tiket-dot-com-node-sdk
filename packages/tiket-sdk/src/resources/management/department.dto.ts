import type { PaginationMeta } from '@aldok10/tiket-sdk/resources/common.dto';

export interface AssignEmployeesToDepartmentData {
  /** Success message */
  message: string;
}

export interface AssignEmployeesToDepartmentRequest {
  /** Query type to identify the department (id or partnerId) */
  queryType: 'id' | 'partnerId';
  /** Key type to identify employees (id or partnerId) */
  employeeKey: 'id' | 'partnerId';
  /** Array of employees to assign to the department */
  employees: EmployeeAssignmentToDepartment[];
}

/**
 * Assign employees to department (response).
 * @see https://developers.tiket.com/#tag/Departments/operation/assignEmployeesToDepartment
 */
export interface AssignEmployeesToDepartmentResponse {
  success: boolean;
  data: AssignEmployeesToDepartmentData;
  metadata: null;
}

/**
 * Create department (response).
 * @see https://developers.tiket.com/#tag/Departments/operation/createDepartment
 */
export interface CreateDepartmentResponse {
  success: boolean;
  data: CreatedDepartment;
  metadata: null;
}

export interface CreateEmployeeDepartment {
  /** Department ID */
  id: number;
  /** Role ID in department */
  roleId: number;
}

export interface CreatedDepartment {
  /** Department ID */
  id: number;
  /** Department name */
  name: string;
  /** Partner department ID */
  partnerId: string;
}

export interface DeleteDepartmentData {
  /** Success message */
  message: string;
}

export interface DeleteDepartmentRequest {
  /** Query type for deletion */
  queryType: string;
}

/**
 * Delete department (response).
 * @see https://developers.tiket.com/#tag/Departments/operation/deleteDepartment
 */
export interface DeleteDepartmentResponse {
  success: boolean;
  data: DeleteDepartmentData;
  metadata: null;
}

export interface Department {
  /** Department ID */
  id: number;
  /** Department name */
  name: string;
  /** Partner department ID */
  partnerId: string;
  /** Department head information */
  head: DepartmentHead;
  /** Number of employees in the department */
  employeeCount: number;
  /** Creation timestamp */
  createdAt: string;
  /** Last update timestamp */
  updatedAt: string;
}

export interface DepartmentDetail {
  /** Department ID */
  id: number;
  /** Partner department ID */
  partnerId: string;
  /** Department name */
  name: string;
  /** List of employees in the department */
  employees: DepartmentEmployee[];
}

/**
 * Get department detail (response).
 * @see https://developers.tiket.com/#tag/Departments/operation/getDepartmentDetails
 */
export interface DepartmentDetailResponse {
  success: boolean;
  data: DepartmentDetail;
  metadata: null;
}

export interface DepartmentEmployee {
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

export interface DepartmentErrorDetail {
  /** Error code */
  code: string;
  /** Error detail message */
  detail: string;
}

export interface DepartmentErrorResponse {
  success: boolean;
  /** Error message */
  message: string;
  error: DepartmentErrorDetail;
}

export interface DepartmentHead {
  /** Employee ID */
  id: number;
  /** Employee name */
  name: string;
  /** Partner employee ID */
  partnerId: string;
  /** Employee email */
  email: string;
}

/** Reusable pagination metadata (alias to PaginationMeta). */
export type DepartmentMetadata = PaginationMeta;
/**
 * Get departments list (response).
 * @see https://developers.tiket.com/#tag/Departments/operation/getDepartments
 */
export interface DepartmentsResponse {
  success: boolean;
  data: Department[];
  metadata: DepartmentMetadata;
}

export interface EmployeeAssignmentToDepartment {
  /** Employee ID */
  id: string;
  /** Role ID for the employee in the department */
  roleId: number;
}

export interface EmployeeDepartment {
  /** Department ID */
  id: number;
  /** Department name */
  name: string;
  /** Partner department ID */
  partnerId: string;
  /** Role ID in department */
  roleId: number;
  /** Role name in department */
  roleName: string;
}

export interface EmployeeUnassignmentFromDepartment {
  /** Employee ID */
  id: string;
}

export interface UnassignEmployeesFromDepartmentData {
  /** Success message */
  message: string;
}

export interface UnassignEmployeesFromDepartmentRequest {
  /** Query type to identify the department (id or partnerId) */
  queryType: 'id' | 'partnerId';
  /** Key type to identify employees (id or partnerId) */
  employeeKey: 'id' | 'partnerId';
  /** Array of employees to unassign from the department */
  employees: EmployeeUnassignmentFromDepartment[];
}

/**
 * Unassign employees from department (response).
 * @see https://developers.tiket.com/#tag/Departments/operation/unassignEmployeesFromDepartment
 */
export interface UnassignEmployeesFromDepartmentResponse {
  success: boolean;
  data: UnassignEmployeesFromDepartmentData;
  metadata: null;
}

/**
 * Update department (response).
 * @see https://developers.tiket.com/#tag/Departments/operation/updateDepartment
 */
export interface UpdateDepartmentResponse {
  success: boolean;
  data: UpdatedDepartment;
  metadata: null;
}

export interface UpdateEmployeeDepartment {
  /** Department ID */
  id: string;
  /** Role ID in department */
  roleId: number;
}

export interface UpdatedDepartment {
  /** Department ID */
  id: number;
  /** Department name */
  name: string;
  /** Partner department ID */
  partnerId: string;
}

/**
 * Create department (request body).
 * @see https://developers.tiket.com/#tag/Departments/operation/createDepartment
 */
export interface CreateDepartmentRequest {
  partnerId?: string;
  name: string;
  [key: string]: unknown;
}

/**
 * Update department (request body).
 * @see https://developers.tiket.com/#tag/Departments/operation/updateDepartment
 */
export interface UpdateDepartmentRequest {
  partnerId?: string;
  name?: string;
  [key: string]: unknown;
}

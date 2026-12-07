import type {
  AssignEmployeesRequest,
  PaginationParams,
} from '@aldok10/tiket-sdk/resources/common.dto';
import type {
  AssignEmployeesToDepartmentResponse,
  CreateDepartmentRequest,
  CreateDepartmentResponse,
  DeleteDepartmentResponse,
  DepartmentDetailResponse,
  DepartmentsResponse,
  UnassignEmployeesFromDepartmentResponse,
  UpdateDepartmentRequest,
  UpdateDepartmentResponse,
} from '@aldok10/tiket-sdk/resources/management/department.dto';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_API_PREFIX;

export class TiketDepartmentService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get list of departments.
   * @see https://developers.tiket.com/#tag/Departments/operation/getDepartments
   */
  list(
    query?: PaginationParams & Record<string, unknown>,
  ): Promise<TiketResult<DepartmentsResponse>> {
    return this.http.get<DepartmentsResponse>(P, '/department', query);
  }

  /**
   * Create a new department.
   * @see https://developers.tiket.com/#tag/Departments/operation/createDepartment
   */
  create(body: CreateDepartmentRequest): Promise<TiketResult<CreateDepartmentResponse>> {
    return this.http.post<CreateDepartmentResponse>(P, '/department', body);
  }

  /**
   * Get department details by ID.
   * @see https://developers.tiket.com/#tag/Departments/operation/getDepartmentDetails
   */
  getById(id: string | number): Promise<TiketResult<DepartmentDetailResponse>> {
    return this.http.get<DepartmentDetailResponse>(
      P,
      `/department/${encodeURIComponent(String(id))}`,
    );
  }

  /**
   * Update an existing department by ID.
   * @see https://developers.tiket.com/#tag/Departments/operation/updateDepartment
   */
  update(
    id: string | number,
    body: UpdateDepartmentRequest,
  ): Promise<TiketResult<UpdateDepartmentResponse>> {
    return this.http.put<UpdateDepartmentResponse>(
      P,
      `/department/${encodeURIComponent(String(id))}`,
      body,
    );
  }

  /**
   * Delete a department by ID.
   * @see https://developers.tiket.com/#tag/Departments/operation/deleteDepartment
   */
  remove(id: string | number): Promise<TiketResult<DeleteDepartmentResponse>> {
    return this.http.delete<DeleteDepartmentResponse>(
      P,
      `/department/${encodeURIComponent(String(id))}`,
    );
  }

  /**
   * Assign employees to a department.
   * @see https://developers.tiket.com/#tag/Departments/operation/assignEmployeesToDepartment
   */
  assignEmployees(
    id: string | number,
    body: AssignEmployeesRequest,
  ): Promise<TiketResult<AssignEmployeesToDepartmentResponse>> {
    return this.http.post<AssignEmployeesToDepartmentResponse>(
      P,
      `/department/${encodeURIComponent(String(id))}/assign`,
      body,
    );
  }

  /**
   * Unassign employees from a department.
   * @see https://developers.tiket.com/#tag/Departments/operation/unassignEmployeesFromDepartment
   */
  unassignEmployees(
    id: string | number,
    body: AssignEmployeesRequest,
  ): Promise<TiketResult<UnassignEmployeesFromDepartmentResponse>> {
    return this.http.post<UnassignEmployeesFromDepartmentResponse>(
      P,
      `/department/${encodeURIComponent(String(id))}/unassign`,
      body,
    );
  }
}

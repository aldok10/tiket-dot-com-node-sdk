import type {
  CreateEmployeeRequest,
  CreateEmployeeResponse,
  DeleteEmployeeResponse,
  EmployeeDetailResponse,
  EmployeeQuery,
  Employees,
  ResendRegistrationLinkResponse,
  UpdateEmployeeRequest,
  UpdateEmployeeResponse,
} from '@aldok10/tiket-sdk/resources/management/employee.dto';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_API_PREFIX;

export class TiketEmployeeService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get list of employees.
   * @see https://developers.tiket.com/#tag/Employees/operation/getEmployees
   */
  list(query?: EmployeeQuery): Promise<TiketResult<Employees>> {
    return this.http.get<Employees>(P, '/employee', query as Record<string, unknown>);
  }

  /**
   * Create a new employee.
   * @see https://developers.tiket.com/#tag/Employees/operation/createEmployee
   */
  create(body: CreateEmployeeRequest): Promise<TiketResult<CreateEmployeeResponse>> {
    return this.http.post<CreateEmployeeResponse>(P, '/employee', body);
  }

  /**
   * Get employee detail by query value.
   * @see https://developers.tiket.com/#tag/Employees/operation/getEmployeeDetail
   */
  getDetail(queryValue: string): Promise<TiketResult<EmployeeDetailResponse>> {
    return this.http.get<EmployeeDetailResponse>(
      P,
      `/employee/detail/${encodeURIComponent(queryValue)}`,
    );
  }

  /**
   * Update an existing employee by ID.
   * @see https://developers.tiket.com/#tag/Employees/operation/updateEmployee
   */
  update(
    id: string | number,
    body: UpdateEmployeeRequest,
  ): Promise<TiketResult<UpdateEmployeeResponse>> {
    return this.http.put<UpdateEmployeeResponse>(
      P,
      `/employee/${encodeURIComponent(String(id))}`,
      body,
    );
  }

  /**
   * Delete an employee by ID.
   * @see https://developers.tiket.com/#tag/Employees/operation/deleteEmployee
   */
  remove(id: string | number): Promise<TiketResult<DeleteEmployeeResponse>> {
    return this.http.delete<DeleteEmployeeResponse>(
      P,
      `/employee/${encodeURIComponent(String(id))}`,
    );
  }

  /**
   * Resend registration link to employee.
   * @see https://developers.tiket.com/#tag/Employees/operation/resendRegistrationLink
   */
  resendRegistrationLink(queryValue: string): Promise<TiketResult<ResendRegistrationLinkResponse>> {
    return this.http.post<ResendRegistrationLinkResponse>(
      P,
      `/employee/resend-registration-link/${encodeURIComponent(queryValue)}`,
    );
  }
}

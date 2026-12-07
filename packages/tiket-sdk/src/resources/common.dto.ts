import type {
  CreateCostCenterResponse,
  DeleteCostCenterResponse,
  GetCostCenterDetailResponse,
  GetCostCenterListResponse,
  UpdateCostCenterResponse,
} from '@aldok10/tiket-sdk/resources/management/cost-center.dto';
import type { GetCustomFieldListResponse } from '@aldok10/tiket-sdk/resources/management/custom-field.dto';
import type {
  AssignEmployeesToDepartmentResponse,
  CreateDepartmentResponse,
  DeleteDepartmentResponse,
  DepartmentDetailResponse,
  DepartmentsResponse,
  UnassignEmployeesFromDepartmentResponse,
  UpdateDepartmentResponse,
} from '@aldok10/tiket-sdk/resources/management/department.dto';
import type {
  CreateEmployeeResponse,
  DeleteEmployeeResponse,
  EmployeeDetailResponse,
  Employees,
  ResendRegistrationLinkResponse,
  UpdateEmployeeResponse,
} from '@aldok10/tiket-sdk/resources/management/employee.dto';
import type {
  AssignEmployeesToGroupResponse,
  CreateGroupResponse,
  DeleteGroupResponse,
  GroupDetailResponse,
  GroupsResponse,
  UnassignEmployeesFromGroupResponse,
  UpdateGroupResponse,
} from '@aldok10/tiket-sdk/resources/management/group.dto';
import type {
  ApproveOrderResponse,
  GetOrderResponse,
} from '@aldok10/tiket-sdk/resources/management/order.dto';
import type {
  AddTravelPlanDetailResponse,
  CancelTravelPlanResponse,
  CreateTravelPlanResponse,
  GetTravelPlanDetailsResponse,
  GetTravelPlanListResponse,
  UpdateTravelPlanDetailResponse,
  UpdateTravelPlanResponse,
} from '@aldok10/tiket-sdk/resources/management/travel-plan.dto';
import type {
  AssignTravelPolicyResponse,
  CreateTravelPolicyResponse,
  DeleteTravelPolicyResponse,
  GetTravelPolicyDetailResponse,
  GetTravelPolicyListResponse,
  UnassignTravelPolicyResponse,
  UpdateTravelPolicyResponse,
} from '@aldok10/tiket-sdk/resources/management/travel-policy.dto';
import type {
  AirlinesResponse,
  CarRentalLocationsResponse,
  CountriesResponse,
  FlightLocationsResponse,
  HotelLocationsResponse,
  TrainStationsResponse,
} from '@aldok10/tiket-sdk/resources/master-data/master-data.dto';
import type {
  CorporateRolesResponse,
  OrganizationRolesResponse,
} from '@aldok10/tiket-sdk/resources/master-data/role.dto';

export interface ErrorDetail {
  message?: string;
}

export interface ErrorResponse {
  /** Application-specific error code */
  code: number;
  /** Human-readable error description */
  message: string;
  data?: unknown;
  error: ErrorDetail;
  serverTime?: string;
}

export interface PaginationMeta {
  /** Current page number */
  page: number;
  /** Number of items per page */
  size: number;
  /** Maximum page number */
  maxPage: number;
  /** Total number of items */
  totalCount: number;
}

export interface TiketEndpointResponseMap {
  'GET /cost-center': GetCostCenterListResponse;
  'POST /cost-center': CreateCostCenterResponse;
  'GET /cost-center/{id}': GetCostCenterDetailResponse;
  'PUT /cost-center/{id}': UpdateCostCenterResponse;
  'DELETE /cost-center/{id}': DeleteCostCenterResponse;
  'GET /custom-field': GetCustomFieldListResponse;
  'GET /department': DepartmentsResponse;
  'POST /department': CreateDepartmentResponse;
  'GET /department/{id}': DepartmentDetailResponse;
  'PUT /department/{id}': UpdateDepartmentResponse;
  'DELETE /department/{id}': DeleteDepartmentResponse;
  'POST /department/{id}/assign': AssignEmployeesToDepartmentResponse;
  'POST /department/{id}/unassign': UnassignEmployeesFromDepartmentResponse;
  'GET /employee': Employees;
  'POST /employee': CreateEmployeeResponse;
  'GET /employee/detail/{queryvalue}': EmployeeDetailResponse;
  'POST /employee/resend-registration-link/{queryValue}': ResendRegistrationLinkResponse;
  'PUT /employee/{id}': UpdateEmployeeResponse;
  'DELETE /employee/{id}': DeleteEmployeeResponse;
  'GET /group': GroupsResponse;
  'POST /group': CreateGroupResponse;
  'GET /group/{id}': GroupDetailResponse;
  'PUT /group/{id}': UpdateGroupResponse;
  'DELETE /group/{id}': DeleteGroupResponse;
  'POST /group/{id}/assign': AssignEmployeesToGroupResponse;
  'POST /group/{id}/unassign': UnassignEmployeesFromGroupResponse;
  'GET /master/airlines': AirlinesResponse;
  'GET /master/car': CarRentalLocationsResponse;
  'GET /master/countries': CountriesResponse;
  'GET /master/flight': FlightLocationsResponse;
  'GET /master/hotel': HotelLocationsResponse;
  'GET /master/train': TrainStationsResponse;
  'GET /order/{orderID}': GetOrderResponse;
  'PATCH /order/{orderID}': ApproveOrderResponse;
  'GET /role/corporate': CorporateRolesResponse;
  'GET /role/organization': OrganizationRolesResponse;
  'GET /travel-plan': GetTravelPlanListResponse;
  'POST /travel-plan': CreateTravelPlanResponse;
  'GET /travel-plan/{id}': GetTravelPlanDetailsResponse;
  'PUT /travel-plan/{id}': UpdateTravelPlanResponse;
  'POST /travel-plan/{id}/cancel': CancelTravelPlanResponse;
  'PATCH /travel-plan/{id}/detail': UpdateTravelPlanDetailResponse;
  'POST /travel-plan/{id}/detail': AddTravelPlanDetailResponse;
  'POST /travel-policy': CreateTravelPolicyResponse;
  'GET /travel-policy': GetTravelPolicyListResponse;
  'GET /travel-policy/{id}': GetTravelPolicyDetailResponse;
  'PUT /travel-policy/{id}': UpdateTravelPolicyResponse;
  'DELETE /travel-policy/{id}': DeleteTravelPolicyResponse;
  'POST /travel-policy/{id}/assign': AssignTravelPolicyResponse;
  'POST /travel-policy/{id}/unassign': UnassignTravelPolicyResponse;
}

export interface PaginationParams {
  page?: number;
  size?: number;
}

export interface ListResponse<T> {
  items?: T[];
  metadata?: {
    page?: number;
    size?: number;
    total?: number;
    totalPage?: number;
  };
}

export interface AssignEmployeesRequest {
  employees: Array<{ id: string | number; partnerId?: string }>;
}

export interface MasterDataQuery extends PaginationParams {
  search?: string;
  [key: string]: unknown;
}

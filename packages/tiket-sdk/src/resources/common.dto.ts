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
  AirlineInfo,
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

export interface AccommodationException {
  /** Maximum price per night */
  maxPrice?: number;
  /** Allowed star ratings. Valid values: 0, 1, 2, 3, 4, 5 */
  starRatings?: string[];
}

export interface AccommodationExceptionDetail {
  /** Currency code */
  currency: string;
  /** Maximum price per night */
  maxPrice: number;
  /** Allowed star ratings */
  starRatings: string[];
}

export interface AccommodationPolicyCountryRequest {
  /** Country group name */
  name: string;
  /** List of country codes */
  countryIds?: string[];
  /** Minimum price limit */
  minPrice?: number;
  /** Maximum price limit */
  maxPrice?: number;
  /** Allowed star ratings */
  starRatings?: string[];
}

export interface AccommodationPolicyDefaultRequest {
  /** Name (empty for default) */
  name?: string;
  /** Country codes (empty for default) */
  countryIds?: string[];
  /** Minimum price limit */
  minPrice?: number;
  /** Maximum price limit */
  maxPrice?: number;
  /** Allowed star ratings */
  starRatings?: string[];
}

export interface AccommodationPolicyRequest {
  /** Policy type. - `single_policy`: only `default` rule applies to all countries. - `multi_policy`: `countries` must contain country-specific rules, with `default` as fallback. */
  policyType: 'single_policy' | 'multi_policy';
  /** Minimum days in advance for booking */
  advanceBookingDay?: number;
  /** Whether add-ons are allowed */
  addOns?: boolean;
  /** Whether insurance is allowed */
  insurance?: boolean;
  /** Country-specific rules. **Required when `policyType` is `multi_policy`** (must contain at least one item). Can be empty array `[]` when `policyType` is `single_policy`. */
  countries?: AccommodationPolicyCountryRequest[];
  default: AccommodationPolicyDefaultRequest;
}

export interface AccommodationProduct {
  /** Public ID of the location */
  publicId: string;
  /** Check-in date (YYYY-MM-DD) */
  startDate: string;
  /** Check-out date (YYYY-MM-DD) */
  endDate: string;
  /** Accommodation booking exception data (submit rules/constraints for this stay) */
  exceptionData?: AccommodationException;
}

export interface AccommodationProductDetailResponse {
  /** Travel plan detail ID */
  id: number;
  /** Public ID of the location */
  publicId: string;
  /** Check-in date */
  startDate: string;
  /** Check-out date */
  endDate: string;
  /** Accommodation booking exception data (or null) */
  exceptionData: AccommodationExceptionDetail | null;
  /** Number of nights */
  nights: number;
  /** Location name */
  location: string;
  /** Location type */
  locationType: string;
}

export type AccommodationProductDetailUpdate = {
  /** Existing travel plan detail ID to update */
  id: number;
} & AccommodationProduct;
export interface AccommodationProductResponse {
  /** Travel plan detail ID */
  id: number;
  /** Public ID of the location */
  publicId: string;
  /** Check-in date */
  startDate: string;
  /** Check-out date */
  endDate: string;
  /** Number of nights */
  nights: number;
  /** Location name */
  location: string;
  /** Location type */
  locationType: string;
}

export interface AssignmentResultItem {
  /** Key type used for lookup */
  key?: string;
  /** IDs that were successfully updated */
  updatedIds?: string[];
  /** IDs that were not found */
  notFoundIds?: string[];
  /** IDs that could not be moved (assign only) */
  notMovedIds?: string[];
}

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

export interface FlightException {
  /** Minimum advance booking in days (0 = no minimum beyond same day rules) */
  advanceBookingDay: number;
  /** Allowed airlines */
  airlines: AirlineInfo[];
  /** Currency for max price */
  currency: string;
  /** Maximum price for the flight segment */
  maxPrice: number;
  /** Allowed seat classes. Valid values (case insensitive): ECONOMY, PREMIUM, PREMIUM_ECONOMY, BUSINESS, FIRST */
  seatClass: string[];
}

export interface FlightExceptionDetail {
  /** Minimum advance booking in days */
  advanceBookingDay: number;
  /** Allowed airlines */
  airlines: AirlineInfo[];
  /** Currency code */
  currency: string;
  /** Maximum price for flight */
  maxPrice: number;
  /** Allowed seat classes */
  seatClass: string[];
}

export interface FlightPolicyDefaultRequest {
  /** Minimum price limit */
  minPrice?: number;
  /** Maximum price limit */
  maxPrice?: number;
  /** Allowed seat classes (empty = all) */
  seatClass?: string[];
  /** Allowed airline codes (empty = all) */
  allowedAirlines?: string[];
}

export interface FlightPolicyRequest {
  /** Policy type. - `single_policy`: only `default` rule applies to all routes. - `multi_policy`: `routes` must contain route-specific rules, with `default` as fallback. */
  policyType: 'single_policy' | 'multi_policy';
  /** Minimum days in advance for booking */
  advanceBookingDay?: number;
  /** Whether add-ons are allowed */
  addOns?: boolean;
  /** Route-specific rules. **Required when `policyType` is `multi_policy`** (must contain at least one item). Can be empty array `[]` when `policyType` is `single_policy`. */
  routes?: FlightPolicyRouteRequest[];
  default: FlightPolicyDefaultRequest;
}

export interface FlightPolicyRouteRequest {
  /** Route name */
  routeName: string;
  /** Flight duration limit in hours (max 1000 hours), mandatory when policyType is `multi_policy` */
  duration: number;
  /** Minimum price limit */
  minPrice?: number;
  /** Maximum price limit */
  maxPrice?: number;
  /** Allowed seat classes (empty = all) */
  seatClass?: string[];
  /** Allowed airline codes (empty = all) */
  allowedAirlines?: string[];
}

export interface FlightProduct {
  /** Departure location code */
  departureCode: string;
  /** Departure location type */
  departureType: 'city' | 'airport';
  /** Arrival location code */
  arrivalCode: string;
  /** Arrival location type */
  arrivalType: 'city' | 'airport';
  /** Trip type */
  tripType: 'one_way' | 'round_trip';
  /** Departure date (YYYY-MM-DD) */
  departureDate: string;
  /** Return date (YYYY-MM-DD), null for one-way trips */
  returnDate?: string | null;
  /** Flight booking exception data (submit rules/constraints for this segment) */
  exceptionData?: FlightException;
}

export interface FlightProductDetailResponse {
  /** Travel plan detail ID */
  id: number;
  /** Departure location code */
  departureCode: string;
  /** Departure location type */
  departureType: string;
  /** Arrival location code */
  arrivalCode: string;
  /** Arrival location type */
  arrivalType: string;
  /** Trip type */
  tripType: string;
  /** Departure date */
  departureDate: string;
  /** Return date (empty string for one-way) */
  returnDate: string;
  /** Flight booking exception data (or null) */
  exceptionData: FlightExceptionDetail | null;
  /** Departure location name */
  departureName: string;
  /** Arrival location name */
  arrivalName: string;
  /** Whether this is a round trip */
  isRoundTrip: boolean;
}

export type FlightProductDetailUpdate = {
  /** Existing travel plan detail ID to update */
  id: number;
} & FlightProduct;
export interface FlightProductResponse {
  /** Travel plan detail ID */
  id: number;
  /** Departure location code */
  departureCode: string;
  /** Departure location type */
  departureType: string;
  /** Arrival location code */
  arrivalCode: string;
  /** Arrival location type */
  arrivalType: string;
  /** Trip type */
  tripType: string;
  /** Departure date */
  departureDate: string;
  /** Return date (empty string for one-way) */
  returnDate: string;
  /** Departure location name */
  departureName: string;
  /** Arrival location name */
  arrivalName: string;
  /** Whether this is a round trip */
  isRoundTrip: boolean;
}

/** Reusable pagination metadata (shape umum: page/size/maxPage/totalCount). */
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

/** Compatibility alias (same shape as PaginationMeta). */
export type Metadata = PaginationMeta;
/** Compatibility alias (same shape as PaginationMeta). */
export type PaginationMetadata = PaginationMeta;
export interface RequestorInfo {
  /** Requestor employee ID */
  id: number;
  /** Requestor name */
  name: string;
  /** Requestor partner ID */
  partnerId: string;
}

export interface SimpleProductPolicyRequest {
  /** Whether booking is enabled for this product */
  enableBooking?: boolean;
}

export interface TrainProduct {
  /** Origin station ID */
  originId: string;
  /** Destination station ID */
  destinationId: string;
  /** Trip type */
  tripType: 'one_way' | 'round_trip';
  /** Departure date (YYYY-MM-DD) */
  departureDate: string;
  /** Return date (YYYY-MM-DD) */
  returnDate?: string;
}

export interface TrainProductDetailResponse {
  /** Travel plan detail ID */
  id: number;
  /** Origin station ID */
  originId: string;
  /** Destination station ID */
  destinationId: string;
  /** Trip type */
  tripType: string;
  /** Departure date */
  departureDate: string;
  /** Return date (empty string for one-way) */
  returnDate: string;
  /** Train booking exception data (currently always null) */
  exceptionData: null;
  /** Departure station code */
  departureCode: string;
  /** Departure station name */
  departureName: string;
  /** Departure station type */
  departureType: string;
  /** Arrival station code */
  arrivalCode: string;
  /** Arrival station name */
  arrivalName: string;
  /** Arrival station type */
  arrivalType: string;
  /** Whether this is a round trip */
  isRoundTrip: boolean;
}

export type TrainProductDetailUpdate = {
  /** Existing travel plan detail ID to update */
  id: number;
} & TrainProduct;
export interface TrainProductResponse {
  /** Travel plan detail ID */
  id: number;
  /** Origin station ID */
  originId: string;
  /** Destination station ID */
  destinationId: string;
  /** Trip type */
  tripType: string;
  /** Departure date */
  departureDate: string;
  /** Return date */
  returnDate: string;
  /** Departure station code */
  departureCode: string;
  /** Departure station name */
  departureName: string;
  /** Departure station type */
  departureType: string;
  /** Arrival station code */
  arrivalCode: string;
  /** Arrival station name */
  arrivalName: string;
  /** Arrival station type */
  arrivalType: string;
  /** Whether this is a round trip */
  isRoundTrip: boolean;
}

export interface WhooshProduct {
  /** Origin station ID */
  originId: string;
  /** Destination station ID */
  destinationId: string;
  /** Trip type */
  tripType: 'one_way' | 'round_trip';
  /** Departure date (YYYY-MM-DD) */
  departureDate: string;
  /** Return date (YYYY-MM-DD) */
  returnDate?: string;
}

export interface WhooshProductDetailResponse {
  /** Travel plan detail ID */
  id: number;
  /** Origin station ID */
  originId: string;
  /** Destination station ID */
  destinationId: string;
  /** Trip type */
  tripType: string;
  /** Departure date */
  departureDate: string;
  /** Return date (empty string for one-way) */
  returnDate: string;
  /** Whoosh booking exception data (currently always null) */
  exceptionData: null;
  /** Departure station code */
  departureCode: string;
  /** Departure station name */
  departureName: string;
  /** Departure station type */
  departureType: string;
  /** Arrival station code */
  arrivalCode: string;
  /** Arrival station name */
  arrivalName: string;
  /** Arrival station type */
  arrivalType: string;
  /** Whether this is a round trip */
  isRoundTrip: boolean;
}

export type WhooshProductDetailUpdate = {
  /** Existing travel plan detail ID to update */
  id: number;
} & WhooshProduct;
export interface WhooshProductResponse {
  /** Travel plan detail ID */
  id: number;
  /** Origin station ID */
  originId: string;
  /** Destination station ID */
  destinationId: string;
  /** Trip type */
  tripType: string;
  /** Departure date */
  departureDate: string;
  /** Return date (empty string for one-way) */
  returnDate: string;
  /** Departure station code */
  departureCode: string;
  /** Departure station name */
  departureName: string;
  /** Departure station type */
  departureType: string;
  /** Arrival station code */
  arrivalCode: string;
  /** Arrival station name */
  arrivalName: string;
  /** Arrival station type */
  arrivalType: string;
  /** Whether this is a round trip */
  isRoundTrip: boolean;
}

/** Endpoint -> response DTO mapping (for reference). */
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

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

export interface SimpleProductPolicyRequest {
  /** Whether booking is enabled for this product */
  enableBooking?: boolean;
}

export interface AssignTravelPolicyData {
  /** Employee assignment result */
  employees?: AssignmentResultItem | null;
  /** Group assignment result */
  groups?: AssignmentResultItem | null;
  /** Department assignment result */
  departments?: AssignmentResultItem | null;
}

/**
 * Assign travel policy (response).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/assignTravelPolicy
 */
export interface AssignTravelPolicyResponse {
  /** Response status code */
  code?: string;
  data?: AssignTravelPolicyData;
}

export interface CreateTravelPolicyData {
  /** Created travel policy ID */
  id?: number;
  /** Travel policy name */
  name?: string;
  /** Partner policy ID */
  partnerId?: string;
  /** Creation timestamp */
  createdAt?: string;
  products?: TravelPolicyProductsResponse;
}

/**
 * Create travel policy (response).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/createTravelPolicy
 */
export interface CreateTravelPolicyResponse {
  /** Whether the request was successful */
  success?: boolean;
  data?: CreateTravelPolicyData;
}

export interface DeleteTravelPolicyData {
  /** Success message */
  message?: string;
}

export interface DeleteTravelPolicyRequest {
  /** Query type for deletion */
  queryType: 'id' | 'partner_id';
}

/**
 * Delete travel policy (response).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/deleteTravelPolicy
 */
export interface DeleteTravelPolicyResponse {
  /** Response status code */
  code?: string;
  data?: DeleteTravelPolicyData;
}

/**
 * Get travel policy detail (response).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/getTravelPolicyDetail
 */
export interface GetTravelPolicyDetailResponse {
  /** Whether the request was successful */
  success?: boolean;
  data?: TravelPolicyDetailData;
}

/**
 * Get travel policy list (response).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/getTravelPolicyList
 */
export interface GetTravelPolicyListResponse {
  /** Response status code */
  code?: string;
  data?: TravelPolicyItem[];
  metadata?: TravelPolicyMetadata;
}

export interface TravelPolicyAccommodationCountryResponse {
  name?: string;
  countryIds?: string[];
  minPrice?: number;
  maxPrice?: number;
  starRatings?: string[];
}

export interface TravelPolicyAccommodationDefaultResponse {
  name?: string;
  minPrice?: number;
  maxPrice?: number;
  starRatings?: string[];
}

export interface TravelPolicyAccommodationResponse {
  policyType?: 'single_policy' | 'multi_policy';
  advanceBookingDay?: number;
  addOns?: boolean;
  insurance?: boolean;
  countries?: TravelPolicyAccommodationCountryResponse[];
  default?: TravelPolicyAccommodationDefaultResponse;
}

export interface TravelPolicyAssignee {
  /** List of assigned employees */
  employees?: TravelPolicyAssigneeEmployee[];
  /** List of assigned group names */
  groups?: string[];
  /** List of assigned department names */
  department?: string[];
}

export interface TravelPolicyAssigneeEmployee {
  /** Employee ID */
  id?: number;
  /** Employee name */
  name?: string;
}

export interface TravelPolicyDetailData {
  /** Travel policy ID */
  id?: number;
  /** Corporate ID */
  corporateID?: number;
  /** Travel policy name */
  name?: string;
  /** Partner policy ID */
  partnerId?: string;
  assignee?: TravelPolicyAssignee;
  products?: TravelPolicyProductsResponse;
  /** Creation timestamp */
  createdAt?: string;
  /** Last update timestamp */
  updatedAt?: string;
}

export interface TravelPolicyFlightDefaultResponse {
  routeName?: string;
  duration?: number;
  minPrice?: number;
  maxPrice?: number;
  seatClass?: string[];
  allowedAirlines?: string[];
}

export interface TravelPolicyFlightResponse {
  policyType?: 'single_policy' | 'multi_policy';
  advanceBookingDay?: number;
  addOns?: boolean;
  routes?: TravelPolicyFlightRouteResponse[];
  default?: TravelPolicyFlightDefaultResponse;
}

export interface TravelPolicyFlightRouteResponse {
  routeName?: string;
  duration?: number;
  minPrice?: number;
  maxPrice?: number;
  seatClass?: string[];
  allowedAirlines?: string[];
}

export interface TravelPolicyItem {
  /** Travel policy ID */
  id?: number;
  /** Travel policy name */
  name?: string;
  /** Partner policy ID */
  partnerId?: string;
  /** Number of employees assigned to this policy */
  employeeCount?: number;
}

export interface TravelPolicyMetadata {
  /** Current page number */
  page?: number;
  /** Number of items per page */
  size?: number;
  /** Total number of pages */
  totalPages?: number;
  /** Total number of travel policies */
  totalCount?: number;
}

export interface TravelPolicyProductsRequest {
  /** Flight policy config (null if not applicable) */
  flight?: FlightPolicyRequest | null;
  /** Accommodation policy config (null if not applicable) */
  accommodation?: AccommodationPolicyRequest | null;
  /** Train policy config (null if not applicable) */
  train?: SimpleProductPolicyRequest | null;
  /** Bus policy config (null if not applicable) */
  bus?: SimpleProductPolicyRequest | null;
  /** Ferry policy config (null if not applicable) */
  ferry?: SimpleProductPolicyRequest | null;
  /** Car rental policy config (null if not applicable) */
  car?: SimpleProductPolicyRequest | null;
  /** Things to do policy config (null if not applicable) */
  toDo?: SimpleProductPolicyRequest | null;
  /** Airport transfer policy config (null if not applicable) */
  airportTransfer?: SimpleProductPolicyRequest | null;
}

export interface TravelPolicyProductsResponse {
  flight?: TravelPolicyFlightResponse | null;
  accommodation?: TravelPolicyAccommodationResponse | null;
  train?: TravelPolicySimpleProductResponse | null;
  bus?: TravelPolicySimpleProductResponse | null;
  ferry?: TravelPolicySimpleProductResponse | null;
  car?: TravelPolicySimpleProductResponse | null;
  toDo?: TravelPolicySimpleProductResponse | null;
  airportTransfer?: TravelPolicySimpleProductResponse | null;
}

export interface TravelPolicySimpleProductResponse {
  enableBooking?: boolean;
}

export interface UnassignTravelPolicyRequest {
  /** List of employee identifiers to unassign */
  employeeIds?: string[];
  /** Key type for employee lookup */
  employeeKey?: 'id' | 'partnerId';
  /** List of group identifiers to unassign */
  groupIds?: string[];
  /** Key type for group lookup */
  groupKey?: 'id' | 'partnerId';
  /** List of department identifiers to unassign */
  departmentIds?: string[];
  /** Key type for department lookup */
  departmentKey?: 'id' | 'partnerId';
  /** Force unassign */
  force?: boolean;
}

/**
 * Unassign travel policy (response).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/unassignTravelPolicy
 */
export interface UnassignTravelPolicyResponse {
  /** Response status code */
  code?: string;
  data?: AssignTravelPolicyData;
}

export interface UpdateTravelPolicyData {
  /** Updated travel policy ID */
  id?: number;
  /** Travel policy name */
  name?: string;
  /** Partner policy ID */
  partnerId?: string;
  /** Last update timestamp */
  updatedAt?: string;
  products?: TravelPolicyProductsResponse;
}

/**
 * Update travel policy (response).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/updateTravelPolicy
 */
export interface UpdateTravelPolicyResponse {
  /** Whether the request was successful */
  success?: boolean;
  data?: UpdateTravelPolicyData;
}

/**
 * Create travel policy (request body).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/createTravelPolicy
 */
export interface CreateTravelPolicyRequest {
  name: string;
  description?: string;
  products?: Record<string, unknown>;
  [key: string]: unknown;
}

/**
 * Update travel policy (request body).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/updateTravelPolicy
 */
export interface UpdateTravelPolicyRequest extends Partial<CreateTravelPolicyRequest> {}

/**
 * Assign travel policy (request body).
 * @see https://developers.tiket.com/#tag/Travel-Policy/operation/assignTravelPolicy
 */
export interface AssignTravelPolicyRequest {
  employees?: Array<{ id: string | number }>;
  departments?: Array<{ id: string | number }>;
  groups?: Array<{ id: string | number }>;
  [key: string]: unknown;
}

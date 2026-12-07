import type {
  AccommodationProduct,
  AccommodationProductDetailResponse,
  AccommodationProductDetailUpdate,
  AccommodationProductResponse,
  FlightProduct,
  FlightProductDetailResponse,
  FlightProductDetailUpdate,
  FlightProductResponse,
  PaginationMetadata,
  RequestorInfo,
  TrainProduct,
  TrainProductDetailResponse,
  TrainProductDetailUpdate,
  TrainProductResponse,
  WhooshProduct,
  WhooshProductDetailResponse,
  WhooshProductDetailUpdate,
  WhooshProductResponse,
} from '@aldok10/tiket-sdk/resources/common.dto';
import type { CostCenterItem } from '@aldok10/tiket-sdk/resources/management/cost-center.dto';
import type {
  CarRentalProduct,
  CarRentalProductDetailResponse,
  CarRentalProductDetailUpdate,
  CarRentalProductResponse,
} from '@aldok10/tiket-sdk/resources/master-data/master-data.dto';

export interface AddTravelPlanDetailData {
  /** Travel plan ID */
  travelPlanId: number;
  /** Travel plan end date after the add (YYYY-MM-DD). Extended automatically when a new product ends after the previous end date. */
  endDate: string;
  /** Newly added products with generated travel plan detail IDs and enriched data */
  products: TravelPlanProductsResponse;
  /** Creation timestamp of the added details */
  createdAt: string;
}

export interface AddTravelPlanDetailRequest {
  /** Query type for identifying the travel plan (can also be sent as query parameter) */
  queryType?: 'id' | 'partner_id';
  /** New travel plan details (products) to add. At least one product is required. */
  products: TravelPlanProducts;
}

/**
 * Add travel plan detail (response).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/addTravelPlanDetail
 */
export interface AddTravelPlanDetailResponse {
  success: boolean;
  data: AddTravelPlanDetailData;
  metadata: Record<string, unknown> | null;
}

export interface CancelTravelPlanData {
  /** Cancellation confirmation message */
  message: string;
}

export interface CancelTravelPlanRequest {
  /** Query type for identifying the travel plan */
  queryType: 'id';
}

/**
 * Cancel travel plan (response).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/cancelTravelPlan
 */
export interface CancelTravelPlanResponse {
  success: boolean;
  data: CancelTravelPlanData;
  metadata: Record<string, unknown> | null;
}

/**
 * Create travel plan (response).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/createTravelPlan
 */
export interface CreateTravelPlanResponse {
  success: boolean;
  data: TravelPlanData;
  metadata: Record<string, unknown> | null;
}

/**
 * Get travel plan details (response).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/getTravelPlanDetails
 */
export interface GetTravelPlanDetailsResponse {
  success: boolean;
  data: TravelPlanDetailData;
  metadata: Record<string, unknown> | null;
}

/**
 * Get travel plan list (response).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/getTravelPlanList
 */
export interface GetTravelPlanListResponse {
  success: boolean;
  data: TravelPlanListItem[];
  metadata: PaginationMetadata;
}

export interface TravelPlanCustomFieldInput {
  /** Custom field definition ID from GET /api/custom-field */
  id: number;
  /** Submitted values as strings (use multiple elements for multi-select fields) */
  value: string[];
}

export interface TravelPlanCustomFieldValue {
  /** Custom field definition ID */
  id: number;
  /** Field display name */
  name: string;
  /** Stored values (one or more strings per field) */
  value: string[];
}

export interface TravelPlanData {
  /** Travel plan ID */
  id: number;
  /** Partner travel plan ID */
  partnerId: string;
  /** Generated travel plan number */
  travelPlanNumber: string;
  /** Travel plan name */
  name: string;
  /** Travel plan start date */
  startDate: string;
  /** Travel plan end date */
  endDate: string;
  /** Travel plan status */
  status: string;
  /** Additional notes */
  notes: string;
  /** Creation timestamp */
  createdAt: string;
  /** Cost center associated with this travel plan */
  costCenter?: CostCenterItem;
  /** Travel plan products with enriched data */
  products: TravelPlanProductsResponse;
}

export interface TravelPlanDetailData {
  /** Travel plan ID */
  id: number;
  /** Partner travel plan ID */
  partnerId: string;
  /** Travel plan name */
  name: string;
  /** Generated travel plan number */
  travelPlanNumber: string;
  /** Trip start date */
  tripStartDate: string;
  /** Trip end date */
  tripEndDate: string;
  /** Travel plan status */
  status: string;
  /** Creation timestamp */
  createdAt: string;
  /** Requestor information */
  requestor: RequestorInfo;
  /** Travel plan products: each category is an array of travel plan details (`id`, `exceptionData`, …) or `null` when unused */
  products: TravelPlanProductsDetailResponse;
  /** Corporate custom field values attached to this travel plan */
  customFields?: TravelPlanCustomFieldValue[];
}

export interface TravelPlanListItem {
  /** Travel plan ID */
  id: number;
  /** Partner travel plan ID */
  partnerId: string;
  /** Travel plan name */
  name: string;
  /** Generated travel plan number */
  travelPlanNumber: string;
  /** List of travel product types included */
  travelProducts: string[];
  /** Trip start date */
  tripStartDate: string;
  /** Trip end date */
  tripEndDate: string;
  /** Travel plan status */
  status: string;
  /** Creation timestamp */
  createdAt: string;
  /** Requestor information */
  requestor: RequestorInfo;
}

export interface TravelPlanProducts {
  /** List of flight bookings */
  flight?: FlightProduct[];
  /** List of accommodation bookings */
  accommodation?: AccommodationProduct[];
  /** List of car rental bookings */
  carRental?: CarRentalProduct[];
  /** List of train bookings */
  train?: TrainProduct[];
  /** List of whoosh bookings */
  whoosh?: WhooshProduct[];
}

export interface TravelPlanProductsDetailResponse {
  /** List of flight bookings with exception data, or null if none */
  flight: FlightProductDetailResponse[];
  /** List of accommodation bookings with exception data, or null if none */
  accommodation: AccommodationProductDetailResponse[];
  /** List of car rental bookings with exception data, or null if none */
  carRental: CarRentalProductDetailResponse[];
  /** List of train bookings, or null if none */
  train: TrainProductDetailResponse[];
  /** List of whoosh bookings, or null if none */
  whoosh: WhooshProductDetailResponse[];
}

export interface TravelPlanProductsResponse {
  /** List of flight bookings, or null if none */
  flight: FlightProductResponse[];
  /** List of accommodation bookings, or null if none */
  accommodation: AccommodationProductResponse[];
  /** List of car rental bookings, or null if none */
  carRental: CarRentalProductResponse[];
  /** List of train bookings, or null if none */
  train: TrainProductResponse[];
  /** List of whoosh bookings, or null if none */
  whoosh: WhooshProductResponse[];
}

export interface UpdateTravelPlanData {
  /** Travel plan ID */
  id: number;
  /** Partner travel plan ID */
  partnerId: string;
  /** Travel plan name */
  name: string;
  /** Travel plan start date */
  startDate: string;
  /** Travel plan end date */
  endDate: string;
  /** Creation timestamp */
  createdAt: string;
  /** Update timestamp */
  updatedAt: string;
  /** Travel plan products with enriched data */
  products: TravelPlanProductsResponse;
}

export interface UpdateTravelPlanDetailData {
  /** Travel plan ID */
  travelPlanId: number;
  /** Updated products with enriched data */
  products: TravelPlanProductsResponse;
  /** Latest update timestamp among the updated details */
  updatedAt: string;
}

export interface UpdateTravelPlanDetailProducts {
  /** Flight product travel plan detail to update */
  flight?: FlightProductDetailUpdate[];
  /** Accommodation product travel plan detail to update */
  accommodation?: AccommodationProductDetailUpdate[];
  /** Car rental product travel plan detail to update */
  carRental?: CarRentalProductDetailUpdate[];
  /** Train product travel plan detail to update */
  train?: TrainProductDetailUpdate[];
  /** Whoosh product travel plan detail to update */
  whoosh?: WhooshProductDetailUpdate[];
}

/**
 * Update travel plan detail (response).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/updateTravelPlanDetail
 */
export interface UpdateTravelPlanDetailResponse {
  success: boolean;
  data: UpdateTravelPlanDetailData;
  metadata: Record<string, unknown> | null;
}

/**
 * Update travel plan (response).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/updateTravelPlan
 */
export interface UpdateTravelPlanResponse {
  success: boolean;
  data: UpdateTravelPlanData;
  metadata: Record<string, unknown> | null;
}

/**
 * Create travel plan (request body).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/createTravelPlan
 */
export interface CreateTravelPlanRequest {
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  assignees?: Array<Record<string, unknown>>;
  products?: Record<string, unknown>;
  customFields?: Array<Record<string, unknown>>;
  [key: string]: unknown;
}

/**
 * Update travel plan (request body).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/updateTravelPlan
 */
export interface UpdateTravelPlanRequest extends Partial<CreateTravelPlanRequest> {}

/**
 * Update/add travel plan detail (request body).
 * @see https://developers.tiket.com/#tag/Travel-Plan/operation/updateTravelPlanDetail
 */
export interface UpdateTravelPlanDetailRequest {
  products?: Record<string, unknown>;
  [key: string]: unknown;
}

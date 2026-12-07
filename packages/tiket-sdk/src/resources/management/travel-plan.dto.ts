import type { PaginationMeta } from '@aldok10/tiket-sdk/resources/common.dto';
import type { CostCenterItem } from '@aldok10/tiket-sdk/resources/management/cost-center.dto';
import type {
  AirlineInfo,
  CarRentalProduct,
  CarRentalProductDetailResponse,
  CarRentalProductDetailUpdate,
  CarRentalProductResponse,
} from '@aldok10/tiket-sdk/resources/master-data/master-data.dto';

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

export interface RequestorInfo {
  /** Requestor employee ID */
  id: number;
  /** Requestor name */
  name: string;
  /** Requestor partner ID */
  partnerId: string;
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
  metadata: PaginationMeta;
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

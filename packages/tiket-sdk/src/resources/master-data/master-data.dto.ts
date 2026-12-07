import type { PaginationMeta } from '@aldok10/tiket-sdk/resources/common.dto';

export interface Airline {
  /** Airline code */
  airlineCode: string;
  /** Airline name */
  airlineName: string;
}

export interface AirlineInfo {
  /** Airline code */
  airlineCode: string;
  /** Airline name */
  airlineName: string;
}

/**
 * Get airlines master data (response).
 * @see https://developers.tiket.com/#tag/Products/operation/getAirlines
 */
export interface AirlinesResponse {
  success: boolean;
  data: Airline[];
  metadata: Record<string, unknown> | null;
}

export interface CarRentalException {
  /** Maximum total price for car rental */
  maxPrice?: number;
}

export interface CarRentalExceptionDetail {
  /** Currency code */
  currency: string;
  /** Maximum total price for car rental */
  maxPrice: number;
}

export interface CarRentalLocation {
  /** Regional ID */
  regionalId: string;
  /** Regional name */
  regionalName: string;
  /** Level ID */
  levelId: string;
  /** Level name */
  levelName: string;
  /** Province ID */
  provinceId: string;
  /** Province name */
  provinceName: string;
  /** City ID */
  cityId: string;
  /** City name */
  cityName: string;
  /** Minimum pickup time (HH:mm format) */
  minPickupTime: string;
  /** Maximum pickup time (HH:mm format) */
  maxPickupTime: string;
  /** Main text for display */
  mainText: string;
  /** Secondary text for display */
  secondaryText: string;
  /** Pickup offset in minutes */
  pickupOffsetMinute: number;
  /** Time zone */
  timeZone: string;
  /** Latitude coordinate */
  latitude: number;
  /** Longitude coordinate */
  longitude: number;
  /** Icon URL */
  iconUrl: string;
}

/**
 * Get car rental locations (response).
 * @see https://developers.tiket.com/#tag/Products/operation/getCarRentalLocations
 */
export interface CarRentalLocationsResponse {
  success: boolean;
  data: CarRentalLocation[];
}

export interface CarRentalProduct {
  /** Regional ID for car rental location */
  regionalId: string;
  /** Whether car rental includes driver */
  withDriver: boolean;
  /** Pickup date (YYYY-MM-DD) */
  pickupDate: string;
  /** Pickup time (HH:mm) */
  pickupTime: string;
  /** Total rental days */
  totalDays: number;
  /** Car rental booking exception data (submit rules/constraints for this rental) */
  exceptionData?: CarRentalException;
}

export interface CarRentalProductDetailResponse {
  /** Travel plan detail ID */
  id: number;
  /** Total rental days */
  totalDays: number;
  /** Regional ID */
  regionalId: string;
  /** Pickup date */
  pickupDate: string;
  /** Pickup time */
  pickupTime: string;
  /** Whether car rental includes driver */
  withDriver: boolean;
  /** Car rental booking exception data (or null) */
  exceptionData: CarRentalExceptionDetail | null;
  /** Regional location name */
  regionalName: string;
}

export type CarRentalProductDetailUpdate = {
  /** Existing travel plan detail ID to update */
  id: number;
} & CarRentalProduct;
export interface CarRentalProductResponse {
  /** Travel plan detail ID */
  id: number;
  /** Total rental days */
  totalDays: number;
  /** Regional ID */
  regionalId: string;
  /** Pickup date */
  pickupDate: string;
  /** Pickup time */
  pickupTime: string;
  /** Whether car rental includes driver */
  withDriver: boolean;
  /** Regional location name */
  regionalName: string;
}

/**
 * Get countries (response).
 * @see https://developers.tiket.com/#tag/Products/operation/getCountries
 */
export interface CountriesResponse {
  success?: boolean;
  data?: Country[];
  /** Server timestamp in ISO 8601 format */
  serverTime?: string;
}

export interface Country {
  /** Country name */
  name?: string;
  /** Public identifier of the country */
  publicId?: string;
}

export interface FlightAirport {
  /** Airport icon URL */
  icon: string;
  /** City code */
  cityCode: string;
  /** Airport code (IATA code) */
  airportCode: string;
  /** Country code (ISO 3166-1 alpha-2) */
  countryCode: string;
  /** Airport name */
  airportName: string;
  /** City name */
  cityName: string;
  /** Country name */
  countryName: string;
  /** Timezone offset in hours */
  timezone: number;
  /** Location type */
  type: string;
  /** Child locations (empty for airports) */
  child: Record<string, unknown>[];
}

export interface FlightCity {
  /** City icon URL */
  icon: string;
  /** City code */
  cityCode: string;
  /** Airport code (same as city code for city type) */
  airportCode: string;
  /** Country code (ISO 3166-1 alpha-2) */
  countryCode: string;
  /** Airport/City name */
  airportName: string;
  /** City name */
  cityName: string;
  /** Country name */
  countryName: string;
  /** Timezone offset in hours */
  timezone: number;
  /** Location type */
  type: string;
  /** Child airports within the city */
  child: FlightAirport[];
}

/**
 * Get flight locations (response).
 * @see https://developers.tiket.com/#tag/Products/operation/getFlightLocations
 */
export interface FlightLocationsResponse {
  success: boolean;
  data: FlightCity[];
  metadata: Record<string, unknown> | null;
}

export interface HotelLocation {
  /** Whether the location is popular */
  popular: boolean;
  /** Location type */
  type: string;
  /** Location label */
  label: string;
  /** Public ID */
  publicId: string;
  /** Location name */
  name: string;
  /** Full location string */
  location: string;
  /** Latitude coordinate */
  latitude: number;
  /** Longitude coordinate */
  longitude: number;
  /** Country information */
  country: HotelLocationCountry;
  /** Region information */
  region: HotelLocationRegion;
  /** Number of hotels in this location */
  hotelCount: number;
  /** Weight value for sorting/ranking */
  weightValue: number;
  /** Weekly weight value */
  weeklyWeightValue: number;
  /** Previous weekly weight value */
  previousWeeklyWeightValue: number;
  /** Hash ID */
  hashId: string;
}

export interface HotelLocationCountry {
  /** Country ID */
  id: string;
  /** Country name */
  name: string;
}

export interface HotelLocationRegion {
  /** Region ID */
  id: string;
  /** Region name */
  name: string;
}

/**
 * Get hotel locations (response).
 * @see https://developers.tiket.com/#tag/Products/operation/getHotelLocations
 */
export interface HotelLocationsResponse {
  success: boolean;
  data: HotelLocation[];
  metadata: Record<string, unknown> | null;
}

export interface TrainStation {
  /** Station ID */
  id: string;
  /** Station code */
  code: string;
  /** Station name */
  name: string;
  /** Station type */
  type: string;
  /** Station location coordinates */
  locator: TrainStationLocator;
  /** City information */
  city: TrainStationCity | null;
  /** Timezone offset */
  timezone: number;
  /** Whether the station is popular */
  popular: boolean;
  /** Station precedence */
  precedence: number;
}

export interface TrainStationCity {
  /** City code */
  code: string;
  /** City name */
  name: string;
  /** City location coordinates */
  locator: TrainStationLocator | null;
  /** Whether the city is popular */
  popular: boolean;
  /** Timezone offset */
  timezone: number;
}

export interface TrainStationLocator {
  /** Latitude coordinate */
  latitude: number;
  /** Longitude coordinate */
  longitude: number;
}

export interface TrainStationsData {
  /** List of train stations */
  train: TrainStation[];
  /** List of whoosh stations */
  whoosh: TrainStation[];
}

/** Reusable pagination metadata (alias to PaginationMeta). */
export type TrainStationsMetadata = PaginationMeta;
/**
 * Get train stations (response).
 * @see https://developers.tiket.com/#tag/Products/operation/getTrainStations
 */
export interface TrainStationsResponse {
  success: boolean;
  data: TrainStationsData;
  metadata: TrainStationsMetadata;
}

import type { MasterDataQuery } from '@aldok10/tiket-sdk/resources/common.dto';
import type {
  AirlinesResponse,
  CarRentalLocationsResponse,
  CountriesResponse,
  FlightLocationsResponse,
  HotelLocationsResponse,
  TrainStationsResponse,
} from '@aldok10/tiket-sdk/resources/master-data/master-data.dto';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_API_PREFIX;

export class TiketMasterDataService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get airlines master data.
   * @see https://developers.tiket.com/#tag/Products/operation/getAirlines
   */
  airlines(query?: MasterDataQuery): Promise<TiketResult<AirlinesResponse>> {
    return this.http.get<AirlinesResponse>(P, '/master/airlines', query as Record<string, unknown>);
  }

  /**
   * Get car rental locations master data.
   * @see https://developers.tiket.com/#tag/Products/operation/getCarRentalLocations
   */
  car(query?: MasterDataQuery): Promise<TiketResult<CarRentalLocationsResponse>> {
    return this.http.get<CarRentalLocationsResponse>(
      P,
      '/master/car',
      query as Record<string, unknown>,
    );
  }

  /**
   * Get countries master data.
   * @see https://developers.tiket.com/#tag/Products/operation/getCountries
   */
  countries(query?: MasterDataQuery): Promise<TiketResult<CountriesResponse>> {
    return this.http.get<CountriesResponse>(
      P,
      '/master/countries',
      query as Record<string, unknown>,
    );
  }

  /**
   * Get flight locations master data.
   * @see https://developers.tiket.com/#tag/Products/operation/getFlightLocations
   */
  flight(query?: MasterDataQuery): Promise<TiketResult<FlightLocationsResponse>> {
    return this.http.get<FlightLocationsResponse>(
      P,
      '/master/flight',
      query as Record<string, unknown>,
    );
  }

  /**
   * Get hotel locations master data.
   * @see https://developers.tiket.com/#tag/Products/operation/getHotelLocations
   */
  hotel(query?: MasterDataQuery): Promise<TiketResult<HotelLocationsResponse>> {
    return this.http.get<HotelLocationsResponse>(
      P,
      '/master/hotel',
      query as Record<string, unknown>,
    );
  }

  /**
   * Get train stations master data.
   * @see https://developers.tiket.com/#tag/Products/operation/getTrainStations
   */
  train(query?: MasterDataQuery): Promise<TiketResult<TrainStationsResponse>> {
    return this.http.get<TrainStationsResponse>(
      P,
      '/master/train',
      query as Record<string, unknown>,
    );
  }
}

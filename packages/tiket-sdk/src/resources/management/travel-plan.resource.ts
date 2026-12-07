import type { PaginationParams } from '@aldok10/tiket-sdk/resources/common.dto';
import type {
  AddTravelPlanDetailResponse,
  CancelTravelPlanResponse,
  CreateTravelPlanRequest,
  CreateTravelPlanResponse,
  GetTravelPlanDetailsResponse,
  GetTravelPlanListResponse,
  UpdateTravelPlanDetailRequest,
  UpdateTravelPlanDetailResponse,
  UpdateTravelPlanRequest,
  UpdateTravelPlanResponse,
} from '@aldok10/tiket-sdk/resources/management/travel-plan.dto';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_API_PREFIX;

export class TiketTravelPlanService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get travel plan list.
   * @see https://developers.tiket.com/#tag/Travel-Plan/operation/getTravelPlanList
   */
  list(
    query?: PaginationParams & Record<string, unknown>,
  ): Promise<TiketResult<GetTravelPlanListResponse>> {
    return this.http.get<GetTravelPlanListResponse>(P, '/travel-plan', query);
  }

  /**
   * Create a new travel plan.
   * @see https://developers.tiket.com/#tag/Travel-Plan/operation/createTravelPlan
   */
  create(body: CreateTravelPlanRequest): Promise<TiketResult<CreateTravelPlanResponse>> {
    return this.http.post<CreateTravelPlanResponse>(P, '/travel-plan', body);
  }

  /**
   * Get travel plan details by ID.
   * @see https://developers.tiket.com/#tag/Travel-Plan/operation/getTravelPlanDetails
   */
  getById(id: string | number): Promise<TiketResult<GetTravelPlanDetailsResponse>> {
    return this.http.get<GetTravelPlanDetailsResponse>(
      P,
      `/travel-plan/${encodeURIComponent(String(id))}`,
    );
  }

  /**
   * Update an existing travel plan by ID.
   * @see https://developers.tiket.com/#tag/Travel-Plan/operation/updateTravelPlan
   */
  update(
    id: string | number,
    body: UpdateTravelPlanRequest,
  ): Promise<TiketResult<UpdateTravelPlanResponse>> {
    return this.http.put<UpdateTravelPlanResponse>(
      P,
      `/travel-plan/${encodeURIComponent(String(id))}`,
      body,
    );
  }

  /**
   * Cancel a travel plan.
   * @see https://developers.tiket.com/#tag/Travel-Plan/operation/cancelTravelPlan
   */
  cancel(id: string | number): Promise<TiketResult<CancelTravelPlanResponse>> {
    return this.http.post<CancelTravelPlanResponse>(
      P,
      `/travel-plan/${encodeURIComponent(String(id))}/cancel`,
    );
  }

  /**
   * Update travel plan detail.
   * @see https://developers.tiket.com/#tag/Travel-Plan/operation/updateTravelPlanDetail
   */
  updateDetail(
    id: string | number,
    body: UpdateTravelPlanDetailRequest,
  ): Promise<TiketResult<UpdateTravelPlanDetailResponse>> {
    return this.http.patch<UpdateTravelPlanDetailResponse>(
      P,
      `/travel-plan/${encodeURIComponent(String(id))}/detail`,
      body,
    );
  }

  /**
   * Add travel plan detail.
   * @see https://developers.tiket.com/#tag/Travel-Plan/operation/addTravelPlanDetail
   */
  createDetail(
    id: string | number,
    body: UpdateTravelPlanDetailRequest,
  ): Promise<TiketResult<AddTravelPlanDetailResponse>> {
    return this.http.post<AddTravelPlanDetailResponse>(
      P,
      `/travel-plan/${encodeURIComponent(String(id))}/detail`,
      body,
    );
  }
}

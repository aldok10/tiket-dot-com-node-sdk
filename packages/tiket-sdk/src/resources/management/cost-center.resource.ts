import type { PaginationParams } from '@aldok10/tiket-sdk/resources/common.dto';
import type {
  CreateCostCenterRequest,
  CreateCostCenterResponse,
  DeleteCostCenterResponse,
  GetCostCenterDetailResponse,
  GetCostCenterListResponse,
  UpdateCostCenterRequest,
  UpdateCostCenterResponse,
} from '@aldok10/tiket-sdk/resources/management/cost-center.dto';
import { TIKET_CORPORATE_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_CORPORATE_API_PREFIX;

export class TiketCostCenterService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get cost center list.
   * @see https://developers.tiket.com/#tag/Cost-Center/operation/getCostCenterList
   */
  list(
    query?: PaginationParams & Record<string, unknown>,
  ): Promise<TiketResult<GetCostCenterListResponse>> {
    return this.http.get<GetCostCenterListResponse>(P, '/cost-center', query);
  }

  /**
   * Create a new cost center.
   * @see https://developers.tiket.com/#tag/Cost-Center/operation/createCostCenter
   */
  create(body: CreateCostCenterRequest): Promise<TiketResult<CreateCostCenterResponse>> {
    return this.http.post<CreateCostCenterResponse>(P, '/cost-center', body);
  }

  /**
   * Get cost center detail by ID.
   * @see https://developers.tiket.com/#tag/Cost-Center/operation/getCostCenterDetail
   */
  getById(id: string | number): Promise<TiketResult<GetCostCenterDetailResponse>> {
    return this.http.get<GetCostCenterDetailResponse>(
      P,
      `/cost-center/${encodeURIComponent(String(id))}`,
    );
  }

  /**
   * Update an existing cost center by ID.
   * @see https://developers.tiket.com/#tag/Cost-Center/operation/updateCostCenter
   */
  update(
    id: string | number,
    body: UpdateCostCenterRequest,
  ): Promise<TiketResult<UpdateCostCenterResponse>> {
    return this.http.put<UpdateCostCenterResponse>(
      P,
      `/cost-center/${encodeURIComponent(String(id))}`,
      body,
    );
  }

  /**
   * Delete a cost center by ID.
   * @see https://developers.tiket.com/#tag/Cost-Center/operation/deleteCostCenter
   */
  remove(id: string | number): Promise<TiketResult<DeleteCostCenterResponse>> {
    return this.http.delete<DeleteCostCenterResponse>(
      P,
      `/cost-center/${encodeURIComponent(String(id))}`,
    );
  }
}

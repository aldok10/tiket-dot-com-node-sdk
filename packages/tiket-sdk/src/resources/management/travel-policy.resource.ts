import type { PaginationParams } from '@aldok10/tiket-sdk/resources/common.dto';
import type {
  AssignTravelPolicyRequest,
  AssignTravelPolicyResponse,
  CreateTravelPolicyRequest,
  CreateTravelPolicyResponse,
  DeleteTravelPolicyResponse,
  GetTravelPolicyDetailResponse,
  GetTravelPolicyListResponse,
  UnassignTravelPolicyResponse,
  UpdateTravelPolicyRequest,
  UpdateTravelPolicyResponse,
} from '@aldok10/tiket-sdk/resources/management/travel-policy.dto';
import { TIKET_CORPORATE_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_CORPORATE_API_PREFIX;

export class TiketTravelPolicyService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get travel policy list.
   * @see https://developers.tiket.com/#tag/Travel-Policy/operation/getTravelPolicyList
   */
  list(
    query?: PaginationParams & Record<string, unknown>,
  ): Promise<TiketResult<GetTravelPolicyListResponse>> {
    return this.http.get<GetTravelPolicyListResponse>(P, '/travel-policy', query);
  }

  /**
   * Create a new travel policy.
   * @see https://developers.tiket.com/#tag/Travel-Policy/operation/createTravelPolicy
   */
  create(body: CreateTravelPolicyRequest): Promise<TiketResult<CreateTravelPolicyResponse>> {
    return this.http.post<CreateTravelPolicyResponse>(P, '/travel-policy', body);
  }

  /**
   * Get travel policy detail by ID.
   * @see https://developers.tiket.com/#tag/Travel-Policy/operation/getTravelPolicyDetail
   */
  getById(id: string | number): Promise<TiketResult<GetTravelPolicyDetailResponse>> {
    return this.http.get<GetTravelPolicyDetailResponse>(
      P,
      `/travel-policy/${encodeURIComponent(String(id))}`,
    );
  }

  /**
   * Update an existing travel policy by ID.
   * @see https://developers.tiket.com/#tag/Travel-Policy/operation/updateTravelPolicy
   */
  update(
    id: string | number,
    body: UpdateTravelPolicyRequest,
  ): Promise<TiketResult<UpdateTravelPolicyResponse>> {
    return this.http.put<UpdateTravelPolicyResponse>(
      P,
      `/travel-policy/${encodeURIComponent(String(id))}`,
      body,
    );
  }

  /**
   * Delete a travel policy by ID.
   * @see https://developers.tiket.com/#tag/Travel-Policy/operation/deleteTravelPolicy
   */
  remove(id: string | number): Promise<TiketResult<DeleteTravelPolicyResponse>> {
    return this.http.delete<DeleteTravelPolicyResponse>(
      P,
      `/travel-policy/${encodeURIComponent(String(id))}`,
    );
  }

  /**
   * Assign employees/departments/groups to a travel policy.
   * @see https://developers.tiket.com/#tag/Travel-Policy/operation/assignTravelPolicy
   */
  assign(
    id: string | number,
    body: AssignTravelPolicyRequest,
  ): Promise<TiketResult<AssignTravelPolicyResponse>> {
    return this.http.post<AssignTravelPolicyResponse>(
      P,
      `/travel-policy/${encodeURIComponent(String(id))}/assign`,
      body,
    );
  }

  /**
   * Unassign employees/departments/groups from a travel policy.
   * @see https://developers.tiket.com/#tag/Travel-Policy/operation/unassignTravelPolicy
   */
  unassign(
    id: string | number,
    body: AssignTravelPolicyRequest,
  ): Promise<TiketResult<UnassignTravelPolicyResponse>> {
    return this.http.post<UnassignTravelPolicyResponse>(
      P,
      `/travel-policy/${encodeURIComponent(String(id))}/unassign`,
      body,
    );
  }
}

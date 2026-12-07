import type { PaginationParams } from '@aldok10/tiket-sdk/resources/common.dto';
import type { GetCustomFieldListResponse } from '@aldok10/tiket-sdk/resources/management/custom-field.dto';
import { TIKET_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_API_PREFIX;

export class TiketCustomFieldService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Get custom field list.
   * @see https://developers.tiket.com/#tag/Custom-Field/operation/getCustomFieldList
   */
  list(
    query?: PaginationParams & Record<string, unknown>,
  ): Promise<TiketResult<GetCustomFieldListResponse>> {
    return this.http.get<GetCustomFieldListResponse>(P, '/custom-field', query);
  }
}

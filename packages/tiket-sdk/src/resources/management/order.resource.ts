import type {
  ApproveOrderRequest,
  ApproveOrderResponse,
} from '@aldok10/tiket-sdk/resources/management/order.dto';
import { TIKET_CORPORATE_API_PREFIX } from '@aldok10/tiket-sdk/tiket.constants';
import type { TiketHttpService, TiketResult } from '@aldok10/tiket-sdk/tiket-http.service';

const P = TIKET_CORPORATE_API_PREFIX;

export class TiketOrderService {
  constructor(private readonly http: TiketHttpService) {}

  /**
   * Approve or reject an order.
   * @see https://developers.tiket.com/#tag/Orders/operation/approveOrder
   */
  decide(
    orderId: string | number,
    body: ApproveOrderRequest,
  ): Promise<TiketResult<ApproveOrderResponse>> {
    return this.http.patch<ApproveOrderResponse>(
      P,
      `/order/${encodeURIComponent(String(orderId))}`,
      body,
    );
  }
}

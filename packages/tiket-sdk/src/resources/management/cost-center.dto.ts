import type { PaginationMeta } from '@aldok10/tiket-sdk/resources/common.dto';
export interface CostCenterItem {
  /** Cost center ID */
  id: number;
  /** Partner cost center ID */
  partnerId: string;
  /** Client's cost center identifier (client-defined format) */
  clientCostCenterId: string;
  /** Cost center name */
  name: string;
  /** Cost center description */
  description: string;
}

/** Reusable pagination metadata (alias to PaginationMeta). */
export type CostCenterMetadata = PaginationMeta;
/**
 * Create cost center (response).
 * @see https://developers.tiket.com/#tag/Cost-Center/operation/createCostCenter
 */
export interface CreateCostCenterResponse {
  success: boolean;
  data: CostCenterItem;
  metadata: null;
}

export interface DeleteCostCenterData {
  /** Success message */
  message: string;
}

export interface DeleteCostCenterRequest {
  /** Query type for deletion (id or partnerId) */
  queryType: 'id' | 'partnerId';
}

/**
 * Delete cost center (response).
 * @see https://developers.tiket.com/#tag/Cost-Center/operation/deleteCostCenter
 */
export interface DeleteCostCenterResponse {
  success: boolean;
  data: DeleteCostCenterData;
  metadata: null;
}

/**
 * Get cost center detail (response).
 * @see https://developers.tiket.com/#tag/Cost-Center/operation/getCostCenterDetail
 */
export interface GetCostCenterDetailResponse {
  success: boolean;
  data: CostCenterItem;
  metadata: null;
}

/**
 * Get cost center list (response).
 * @see https://developers.tiket.com/#tag/Cost-Center/operation/getCostCenterList
 */
export interface GetCostCenterListResponse {
  success: boolean;
  data: CostCenterItem[];
  metadata: CostCenterMetadata;
}

/**
 * Update cost center (response).
 * @see https://developers.tiket.com/#tag/Cost-Center/operation/updateCostCenter
 */
export interface UpdateCostCenterResponse {
  success: boolean;
  data: CostCenterItem;
  metadata: null;
}

/**
 * Create cost center (request body).
 * @see https://developers.tiket.com/#tag/Cost-Center/operation/createCostCenter
 */
export interface CreateCostCenterRequest {
  partnerId?: string;
  name: string;
  [key: string]: unknown;
}

/**
 * Update cost center (request body).
 * @see https://developers.tiket.com/#tag/Cost-Center/operation/updateCostCenter
 */
export interface UpdateCostCenterRequest {
  partnerId?: string;
  name?: string;
  [key: string]: unknown;
}

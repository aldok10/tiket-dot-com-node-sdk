import type { PaginationMeta } from '@aldok10/tiket-sdk/resources/common.dto';
export interface CustomFieldDetail {
  /** Minimum length (text/textarea) or minimum numeric value (number) */
  min?: number;
  /** Maximum length or maximum numeric value */
  max?: number;
  /** Allowed options for Single Selection or Multiple Selection fields */
  value?: string[];
}

export interface CustomFieldListItem {
  /** Custom field definition ID (referenced when submitting travel plan custom field values) */
  id: number;
  /** Display name of the field */
  fieldName: string;
  /** Field type. List API may return Title Case (e.g. Text, Number). Normalized values include text, textarea, number, single_selection, multiple_selection — see Confluence “Example Response Data”. */
  fieldType: string;
  /** Field description / help text */
  description: string;
  /** Filterable via list query parameter */
  status: 'active' | 'inactive';
  /** Whether the field is mandatory on forms where it applies */
  required: boolean;
  /** Surfaces where this field is shown (e.g. Travel Plan, Booking Form) */
  applied: string[];
  /** Constraints and selection options */
  detail: CustomFieldDetail;
}

/** Reusable pagination metadata (alias to PaginationMeta). */
export type CustomFieldListMetadata = PaginationMeta;
/**
 * Get custom field list (response).
 * @see https://developers.tiket.com/#tag/Custom-Field/operation/getCustomFieldList
 */
export interface GetCustomFieldListResponse {
  success: boolean;
  data: CustomFieldListItem[];
  metadata: CustomFieldListMetadata;
}

export interface GetOrderCustomFieldValue {
  /** Custom field definition ID */
  id?: number;
  /** Custom field type */
  type?: string;
  /** Custom field display name */
  name?: string;
  /** Stored custom field values */
  value?: string[];
}

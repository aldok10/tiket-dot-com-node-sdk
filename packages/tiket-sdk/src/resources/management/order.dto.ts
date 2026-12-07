import type { GetOrderCustomFieldValue } from '@aldok10/tiket-sdk/resources/management/custom-field.dto';

/**
 * Approve/reject order (response).
 * @see https://developers.tiket.com/#tag/Orders/operation/approveOrder
 */
export interface ApproveOrderResponse {
  success: boolean;
  data: Order;
  metadata: null;
}

export interface GetOrderContact {
  /** Contact email address */
  email?: string;
  /** Tiket account ID */
  accountId?: number;
  /** Contact phone number */
  phoneNumber?: string;
  /** Contact person name */
  contactName?: string;
  /** Contact title or salutation */
  title?: string;
}

export interface GetOrderData {
  /** Corporate ID */
  corporateId?: number;
  /** Tiket order ID */
  orderId?: number;
  /** Order approval status */
  approvalStatus?: string;
  /** Order status */
  orderStatus?: string;
  /** Total order amount */
  totalAmount?: string;
  /** Product type */
  productType?: string;
  /** Product-specific order details. The structure varies depending on `productType`; see **Webhooks > Order Details by Product Type** for examples per product type (flight, hotel, train, bus, ferry, car, airport_transfer, event). The referenced schema below shows a hotel example. */
  orderDetails?: GetOrderDetails;
  rescheduleInfo?: GetOrderRescheduleInfo;
  /** Whether the order complies with travel policy */
  complyTravelPolicy?: boolean;
  /** Whether the order complies with travel plan exception rules */
  complyTravelPlanException?: boolean;
  /** Custom field values associated with the order */
  customFields?: GetOrderCustomFieldValue[];
  contact?: GetOrderContact;
  /** E-ticket download URLs per order detail */
  eTicket?: GetOrderETicket[];
  /** Email of the user who created the order */
  createdBy?: string;
}

export interface GetOrderDetails {
  /** Number of guests */
  guest?: number;
  /** Stay duration in nights */
  duration?: number;
  /** Number of rooms or units booked */
  quantity?: number;
  /** Hotel name */
  hotelName?: string;
  /** Booking confirmation code */
  bookingCode?: string;
  /** Check-in date */
  checkinDate?: string;
  hotelDetail?: GetOrderHotelDetail;
  /** Check-out date */
  checkoutDate?: string;
  /** Order detail ID */
  orderDetailId?: number;
}

export interface GetOrderETicket {
  /** E-ticket PDF download URL */
  url?: string;
  /** Order detail ID associated with the e-ticket */
  orderDetailID?: number;
}

export interface GetOrderHotelDetail {
  /** Hotel booking status */
  status?: string;
  /** Room type name */
  typeRoom?: string;
  /** Number of rooms */
  roomNumber?: number;
  /** Hotel star rating */
  starRating?: number;
  /** Special request notes */
  specialRequest?: string;
}

export interface GetOrderRescheduleInfo {
  /** Previous Tiket order ID */
  oldOrderId?: number;
  /** Previous order detail ID */
  oldOrderDetailId?: number;
}

/**
 * Get order details (response).
 * @see https://developers.tiket.com/#tag/Orders/operation/getOrder
 */
export interface GetOrderResponse {
  success: boolean;
  data: GetOrderData;
  metadata: null;
}

export interface Order {
  /** Corporate order record ID */
  id?: number;
  corporateID?: number;
  /** Tiket order ID */
  orderID?: number;
  referenceOrderID?: number;
  referenceTable?: string;
  orderHash?: string;
  productType?: string;
  subProductType?: string;
  invoiceID?: number;
  employeeID?: number;
  paymentType?: string;
  paymentMethod?: string;
  paymentStatus?: string;
  orderStatus?: string;
  paymentExpired?: string;
  orderExpired?: string;
  amount?: string;
  rebookingStatus?: string;
  remainingAmount?: string;
  serviceFeeAmount?: string;
  taxAmount?: string;
  serviceTaxConfiguration?: OrderServiceTaxConfigurationItem[];
  orderNotes?: string;
  /** User ID of the approver */
  approvedBy?: number;
  /** Notes recorded on approval */
  approvalNotes?: string;
  utcCreatedAt?: string;
  utcUpdatedAt?: string;
}

export interface OrderErrorDetail {
  /** Error code */
  code: string;
  /** Error detail */
  detail: string;
}

export interface OrderErrorResponse {
  success: boolean;
  /** Error message */
  message: string;
  error: OrderErrorDetail;
}

export interface OrderServiceTaxConfigurationItem {
  serviceFee: number;
  serviceType: string;
  taxFee: number;
  taxType: string;
}

/**
 * Approve or reject order (request body).
 * @see https://developers.tiket.com/#tag/Orders/operation/approveOrder
 */
export interface ApproveOrderRequest {
  action: 'APPROVE' | 'REJECT';
  note?: string;
  [key: string]: unknown;
}

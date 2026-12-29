// Row types mirroring db/schema.sql (Phase 1).

export type BillingType = "one_time" | "recurring";
export type OrderStatus = "pending" | "paid" | "canceled";
export type MessageStatus = "new" | "contacted";

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  /** Price in minor units (centavos): 1200000 = $12,000.00 MXN */
  price: number;
  currency: string;
  billing_type: BillingType;
  features: string[];
  stripe_price_id: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  customer_name: string | null;
  customer_email: string;
  service_id: string | null;
  stripe_session_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  status: OrderStatus;
  amount: number;
  currency: string;
  billing_type: BillingType;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  preferred_date: string | null;
  status: MessageStatus;
  created_at: string;
}


export type ProductType = "starter" | "growth"

export type Product = {
  id: string;
  type: ProductType;
  name: string;
  price: number;
  credits: number;
  perCreditPrice: number;
  badge: string | null;
}


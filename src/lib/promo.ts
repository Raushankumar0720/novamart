export interface PromoDefinition {
  code: string;
  label: string;
  minSubtotal: number;
  type: "percent" | "freeship";
  value: number;
}

export const PROMO_CODES: PromoDefinition[] = [
  {
    code: "WELCOME10",
    label: "10% off your order",
    minSubtotal: 0,
    type: "percent",
    value: 10,
  },
  {
    code: "SAVE15",
    label: "15% off orders $100+",
    minSubtotal: 100,
    type: "percent",
    value: 15,
  },
  {
    code: "FREESHIP",
    label: "Free doorstep shipping",
    minSubtotal: 0,
    type: "freeship",
    value: 0,
  },
];

export interface PromoEvaluation {
  valid: boolean;
  code: string;
  label: string;
  discount: number;
  shippingFee: number;
  error?: string;
}

export function evaluatePromoCode(
  rawCode: string | undefined | null,
  subtotal: number,
  baseShippingFee: number
): PromoEvaluation {
  const normalized = (rawCode ?? "").trim().toUpperCase();
  if (!normalized) {
    return {
      valid: false,
      code: "",
      label: "",
      discount: 0,
      shippingFee: baseShippingFee,
    };
  }

  const promo = PROMO_CODES.find((p) => p.code === normalized);
  if (!promo) {
    return {
      valid: false,
      code: normalized,
      label: "",
      discount: 0,
      shippingFee: baseShippingFee,
      error: "Invalid promo code. Try WELCOME10, SAVE15, or FREESHIP.",
    };
  }

  if (subtotal < promo.minSubtotal) {
    return {
      valid: false,
      code: promo.code,
      label: promo.label,
      discount: 0,
      shippingFee: baseShippingFee,
      error: `${promo.code} requires a minimum subtotal of $${promo.minSubtotal}.`,
    };
  }

  if (promo.type === "freeship") {
    return {
      valid: true,
      code: promo.code,
      label: promo.label,
      discount: 0,
      shippingFee: 0,
    };
  }

  const discount = Number(((subtotal * promo.value) / 100).toFixed(2));
  return {
    valid: true,
    code: promo.code,
    label: promo.label,
    discount,
    shippingFee: baseShippingFee,
  };
}

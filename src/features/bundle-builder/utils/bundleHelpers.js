
import { SHIPPING } from "../../../shared/utils/constants.js";

export function getProductQuantity(product, selection) {
  if (!selection) return 0;
  if (product.variants?.length) {
    return Object.values(selection.variants ?? {}).reduce((total, quantity) => total + quantity, 0);
  }
  return selection.quantity ?? 0;
}

export function isProductSelected(product, selection) {
  return getProductQuantity(product, selection) > 0;
}

export function getSelectedCount(products, selections) {
  return products.filter((product) => isProductSelected(product, selections[product.id])).length;
}

export function getReviewRows(productsByCategory, selections) {
  return Object.entries(productsByCategory).map(([category, products]) => ({
    category,
    items: products.flatMap((product) => {
      const selection = selections[product.id];
      if (!selection) return [];
      if (product.variants?.length) {
        return product.variants
          .filter((variant) => (selection.variants?.[variant.id] ?? 0) > 0)
          .map((variant) => ({
            product,
            variant,
            quantity: selection.variants[variant.id],
            key: `${product.id}-${variant.id}`
          }));
      }
      return selection.quantity > 0
        ? [{ product, quantity: selection.quantity, key: product.id }]
        : [];
    })
  })).filter((section) => section.items.length > 0);
}

export function calculateOrderSummary(productsByCategory, selections) {
  let subtotal = 0;
  let compareAtTotal = 0;

  Object.values(productsByCategory).flat().forEach((product) => {
    const selection = selections[product.id];
    if (!selection) return;

    const quantity = product.variants?.length
      ? Object.values(selection.variants ?? {}).reduce((sum, value) => sum + value, 0)
      : (selection.quantity ?? 0);

    subtotal += product.price * quantity;
    compareAtTotal += (product.compareAtPrice ?? product.price) * quantity;
  });

  const savings = Math.max(compareAtTotal - subtotal, 0);
  const isFree = subtotal >= SHIPPING.FREE_THRESHOLD;
  const shipping = isFree ? 0 : SHIPPING.COST;
  const shippingCost = SHIPPING.COST;


  return {
    subtotal,
    compareAtTotal,
    savings,
    shipping,
    isFreeShipping: isFree,
    shippingCost: shippingCost,
    total: subtotal + shipping
  };
}

export function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
}
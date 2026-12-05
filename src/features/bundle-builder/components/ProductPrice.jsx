import { formatPrice } from "../utils/bundleHelpers";

export default function ProductPrice({ product, className, className1, className2 }) {
  const billing = product.billing != "" ? product.billing : "";

  return (
    <div className={` ${className}  flex flex-col md:flex-row lg:flex-col items-end justify-end `}>
      {product.compareAtPrice > product.price && (
        <span className={` ${className1} font-[400]  text-[12px] md:text-[16px] lg:text-[14px] font-gilroyRegular leading-[100%] tracking-[0.6px] line-through text-DisPrice`}>
          {formatPrice(product.compareAtPrice)}{billing}
        </span>
      )}
      <span className={` ${className2} ${product.price === 0 ? "font-gilroySemiBold" : "font-gilroyRegular"} font-[400] text-[12px] md:text-[16px] lg:text-[14px] leading-[100%] tracking-[0.6px] text-AfterDisPrice`}>
        {product.price === 0 ? "FREE" : formatPrice(product.price)}{billing}
      </span>
    </div>
  );
}
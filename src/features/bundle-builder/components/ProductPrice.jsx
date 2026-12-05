import { formatPrice } from "../utils/bundleHelpers";

export default function ProductPrice({ product, className1, className2, }) {
  return (
    <div className="flex flex-wrap flex-col items-end gap-[3px]">

      {product.compareAtPrice > product.price && (
        <span className={` ${className1} font-[400]  text-[12px]  sm:text-[14px] font-gilroyRegular leading-[100%] tracking-[0.6px] line-through text-DisPrice`}>
          {formatPrice(product.compareAtPrice)}
        </span>
      )}
      <span className={` ${className2} ${product.price === 0 ? "font-gilroySemiBold" : "font-GilroyRegula"} font-[400] text-[12px]  sm:text-[14px] leading-[100%] tracking-[0.6px] text-AfterDisPrice`}>
        {product.price === 0 ? "FREE" : formatPrice(product.price)}
      </span>
    </div>
  );
}
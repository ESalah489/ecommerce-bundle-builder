
import { useEffect, useState } from "react";
import { useBundle } from "../hooks/useBundle";
import QuantityStepper from "../../../shared/components/ui/QuantityStepper";
import ProductPrice from "./ProductPrice";

export default function VariantSelector({ product }) {
  const { state, dispatch } = useBundle();
  const variants = state.selections[product.id]?.variants ?? {};

  const [selectedVariantId, setSelectedVariantId] = useState(
    () => product.variants[0]?.id
  );

  useEffect(() => {
    if (!product.variants?.some((v) => v.id === selectedVariantId)) {
      setSelectedVariantId(product.variants?.[0]?.id);
    }
  }, [product.variants, selectedVariantId]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const activeQty = activeVariant ? (variants[activeVariant.id] ?? 0) : 0;

  const handleQuantityChange = (newQty) => {
    if (!activeVariant) return;
    dispatch({
      type: "SET_VARIANT_QUANTITY",
      payload: {
        productId: product.id,
        variantId: activeVariant.id,
        quantity: newQty,
      },
    });
  };

  return (
    <div className="flex flex-col gap-3 ">
      <div
        className="flex flex-wrap gap-1.5 py-[1px]  w-full  "
        role="radiogroup"
        aria-label={`${product.name} variants`}
      >
        {product.variants.map((variant) => {
          const isSelected = variant.id === activeVariant?.id;
          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelectedVariantId(variant.id)}
              className={`flex items-center rounded-[2px] border  border-[0.5px] text-[10px]  sm:text-[13px] transition-all duration-200 ${isSelected
                ? "bg-ActiveBG/4 border-ActiveBR px-[3.5px] py-[1px]"
                : "border-NonActiveBR px-[5px] py-[1px]"
                }`}
            >
              <img
                src={variant.image || product.image}
                alt={variant.name}
                className="h-7 w-7  shrink-0  object-contain"
              />
              <span className="font-[400]  text-[10px] font-gilroyMedium leading-[100%] tracking-[0.6px] text-LargeText ">{variant.name}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center  justify-between  ">
        <div className="w-[80px]">
          <QuantityStepper
            value={activeQty}
            onChange={handleQuantityChange}
            ariaLabel={`${product.name} ${activeVariant?.name ?? ""} quantity`}
          />
        </div>
        <div className=" flex justify-end ">
          <ProductPrice product={product} className=" gap-[3px] " />
        </div>
      </div>
    </div>
  );
}
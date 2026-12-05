import { useState } from "react";
import { useBundle } from "../hooks/useBundle";
import { getProductQuantity } from "../utils/bundleHelpers";
import ProductPrice from "./ProductPrice";
import VariantSelector from "./VariantSelector";
import QuantityStepper from "../../../shared/components/ui/QuantityStepper";

export default function ProductCard({ product }) {
  const { state, dispatch } = useBundle();
  const [imageError, setImageError] = useState(false);

  const selection = state.selections[product.id];
  const selectedQuantity = getProductQuantity(product, selection);
  const selected = selectedQuantity > 0;

  const setQuantity = (quantity) => {
    dispatch({ type: "SET_QUANTITY", payload: { productId: product.id, quantity } });
  };

  return (
    <article
      className={`relative  min-w-0 h-auto md:h-full lg:h-full flex md:flex-col lg:flex-row items-center gap-[19px] md:gap-2.5 lg:gap-[19px] overflow-hidden rounded-[10px] p-[11px] bg-white  transition-all duration-200 ${selected
        ? "border-Active/70 outline-2 outline-Active/70"
        : "border-line"
        }`}
    > {product.discount > 0 && (
      <span className="absolute left-[10px] top-[10px] z-[2] border-none outline-0 flex gap-2.5 rounded-[10px] bg-Active px-1.5 py-0.5 font-[400] text-[10px]  sm:text-[12px] font-gilroySemiBold  leading-[100%] tracking-[0px] text-White ">
        Save {product.discount}%
      </span>
    )}
      <div className=" flex h-[137px] md:h-[150px] lg:h-[137px] w-[101px] md:w-full lg:w-[101px]  shrink-0 items-center justify-center overflow-hidden ">
        {product.image && !imageError ? (
          <img
            className="h-full w-full object-contain"
            src={product.image}
            alt={product.name}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="grid  h-[137px] md:h-[150px] lg:h-[137px] w-[101px] md:w-full lg:w-[101px]  place-items-center p-2 text-center font-[400]  text-[10px]  sm:text-[12px] font-gilroySemiBold  leading-[100%] tracking-[0.6px] text-LargeText ">
            {product.name}
          </div>
        )}
      </div>
      <div className="flex min-w-0 h-full   w-full flex-col justify-between gap-[10px] ">
        <div className="flex flex-col justify-between  items-start gap-2 ">
          <h3 className="font-[400]    text-[16px] md:text-[18px] lg:text-[16px] font-gilroySemiBold  leading-[100%] tracking-[0.6px] text-LargeText ">{product.name}</h3>
          <p className="font-[400]  text-[10px] md:text-[14px] lg:text-[12px] font-gilroyMedium  leading-[130%] tracking-[0.6px] text-LargeText/75 ">{product.description.slice(0, 65)}
            <button
              className="font-gilroyMedium text-[10px] md:text-[14px] lg:text-[12px] font-medium leading-[130%] px-1 tracking-[0.6px] text-Active/75 underline decoration-solid decoration-0"
              type="button"
            >
              Learn more
            </button></p>
        </div>

        {product.variants?.length > 0 ? (
          <div className="flex flex-col gap-[10px]  ">
            <VariantSelector product={product} />
          </div>
        ) : (
          <div className="flex items-center justify-between  gap-2  ">
            <div className="w-[80px]">

              <QuantityStepper
                value={selection?.quantity ?? 0}
                onChange={setQuantity}
                ariaLabel={`${product.name} quantity`}
              /></div>
            <ProductPrice product={product} className="gap-[3px]" />

          </div>
        )}
      </div>
    </article>
  );
}
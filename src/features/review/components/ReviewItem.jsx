import { useBundle } from "../../bundle-builder/hooks/useBundle";
import QuantityStepper from "../../../shared/components/ui/QuantityStepper";
import ProductPrice from "../../bundle-builder/components/ProductPrice";
import HighlightWord from "../../../shared/components/ui/HighlightWord";

export default function ReviewItem({ item }) {
  const { dispatch } = useBundle();
  const { product, variant, quantity } = item;
  const updateQuantity = (nextQuantity) => {
    if (variant) {
      dispatch({
        type: "SET_VARIANT_QUANTITY",
        payload: { productId: product.id, variantId: variant.id, quantity: nextQuantity }
      });
    } else {
      dispatch({
        type: "SET_QUANTITY",
        payload: { productId: product.id, quantity: nextQuantity }
      });
    }
  };
  const isUnlimited = product.name.toLowerCase().includes("unlimited");

  return (
    <div className=" flex items-center justify-between gap-1 md:gap-2 lg:gap-1 ">
      <div className=" relative  flex items-center  gap-[12px] w-[60%] md:w-full lg:w-[52%]  ">
        <div className="grid h-[41px] w-[41px] flex-[0_0_41px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f1f4f8]">
          <img src={product.image} className=" object-contain" alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />
        </div>
        <h3 className={` font-[400] leading-[16px] tracking-[0.5%] ${isUnlimited ? " text-[14px] md:text-[20px] lg:text-[16px] font-gilroyBold" : "text-LargeText text-[12px] md:text-[18px] lg:text-[14px] font-gilroyMedium"
          }`}>  <HighlightWord text={product.name} word="Unlimited" />
        </h3>
        {item.variant ? (
          <span
            className="absolute hidden lg:block -right-24 bottom-[35%] size-2.5 rounded-xl"
            style={{ backgroundColor: item.variant.color }}
            aria-hidden="true"
          />
        ) : (
          <span
            className="absolute hidden lg:block  -right-24 bottom-[35%] size-2.5 rounded-full border border-red-500"
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-red-500" />
          </span>
        )}

      </div>
      <div className="w-[23%]  md:w-fit  lg:w-[23%]">
        <QuantityStepper value={quantity} className="bg-White !border-0  !text-AfterDisPrice" onChange={updateQuantity} compact ariaLabel={`${product.name} quantity`} />
      </div>
      <div className="flex flex-col  w-[20%] md:w-fit lg:w-[25%] ">
        <ProductPrice className=" gap-[3px] md:gap-[10px] lg:gap-[3px] " className1="!text-RevPrice  text-[12px]  md:text-[16px] lg:text-[14px]" className2="!text-Active text-[12px]  md:text-[16px] lg:text-[14px]" product={product} />
      </div>
    </div>
  );
}
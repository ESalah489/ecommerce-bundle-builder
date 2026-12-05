import { useBundle } from "../../bundle-builder/hooks/useBundle";
import QuantityStepper from "../../../shared/components/ui/QuantityStepper";
import ProductPrice from "../../bundle-builder/components/ProductPrice";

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

  return (
    <div className=" flex items-center justify-between gap-[4px]">
      <div className=" flex items-center  gap-[12px] w-[60%] ">
        <div className="grid h-[41px] w-[41px] flex-[0_0_41px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f1f4f8]">
          <img src={product.image} className="h-full w-full object-contain" alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />
        </div>
        <h3 className="font-[400] text-[12px]  sm:text-[14px] font-gilroyMedium   leading-[16px] tracking-[0.5%] text-LargeText">{product.name}</h3>
      </div>
      <div className="w-[20%]">
              <QuantityStepper value={quantity} className="bg-White !border-0   !text-AfterDisPrice" onChange={updateQuantity} compact ariaLabel={`${product.name} quantity`} />
      </div>
      <div className="flex flex-col gap-1  w-[20%] ">
        <ProductPrice className1="!text-RevPrice !text-[12px]  !sm:text-[14px]" className2="!text-Active !text-[12px]   !sm:text-[14px]" product={product} />
      </div>
    </div>
  );
}
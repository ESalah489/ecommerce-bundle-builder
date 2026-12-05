import Shapping from "../../../assets/icons/Shapping.svg";

export default function ShippingInfo({ isFree, cost }) {

  return (
    <div className="flex items-center justify-between gap-1 pt-5   px-5">
      <div className="flex w-[60%] items-center gap-3">
        <div className="grid h-[41px] w-[41px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f1f4f8]">
          <img
            src={Shapping}
            className="h-full w-full object-contain"
            alt=""
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        </div>
        <h3 className="font-gilroyMedium text-[12px] font-[400] leading-[16px] text-LargeText md:text-[18px] lg:text-[14px]">
          Fast Shipping
        </h3>
      </div>

      <div className="flex w-[25%] flex-col items-end gap-1">
        {isFree ? (
          <div className="flex gap-[3px] md:gap-[10px] lg:gap-[3px] flex-col md:flex-row lg:flex-col items-center justify-center">
            <span className="font-gilroyMedium text-[12px] md:text-[16px] lg:text-[14px] line-through leading-[12px] text-LargeText/60 md:text-[14px] lg:text-[11px]">
              ${cost.toFixed(2)}
            </span>
            <span className="font-gilroySemiBold text-[12px] md:text-[16px] lg:text-[14px] leading-[16px] text-Active md:text-[16px] lg:text-[14px]">
              FREE
            </span>
          </div>
        ) : (
          <span className="font-gilroySemiBold text-[12px] md:text-[16px] lg:text-[14px] leading-[16px] text-LargeText md:text-[16px] lg:text-[14px]">
            ${cost.toFixed(2)}
          </span>
        )}
      </div>
    </div>
  );
}
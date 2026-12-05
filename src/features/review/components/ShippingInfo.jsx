import Shapping from "../../../assets/icons/Shapping.svg";

export default function ShippingInfo({ total, limit = 1000 }) {
  const isFreeShipping = total >= parseFloat(limit);


  return (
    <div className=" flex items-center pt-5 justify-between gap-[4px]">
      <div className=" flex items-center  gap-[12px] w-[60%] ">
        <div className="grid h-[41px] w-[41px] flex-[0_0_41px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f1f4f8]">
          <img src={Shapping} className="h-full w-full object-contain" alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />
        </div>
        <h3 className="font-[400] text-[12px]  sm:text-[14px] font-gilroyMedium   leading-[16px] tracking-[0.5%] text-LargeText">Fast Shipping</h3>
      </div>
      <div className="flex flex-col gap-1  w-[20%] ">
        {isFreeShipping && (
          <span className="font-[400] text-[12px]  sm:text-[14px] text-end font-gilroySemiBold leading-[16px] tracking-[0.5%] text-Active ">
            FREE
          </span>
        )}
      </div>
    </div>

  );
}
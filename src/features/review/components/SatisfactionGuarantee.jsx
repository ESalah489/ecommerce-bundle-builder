import Satisfaction from "../../../assets/images/shapping/Satisfaction1.svg";
import { formatPrice } from "../../bundle-builder/utils/bundleHelpers";

export default function SatisfactionGuarantee({ summary }) {
  const monthlyPrice = summary.total / 12;

  return (
    <div className="flex flex-col w-full justify-between gap-3 md:gap-4  lg:gap-3  my-2  ">
      <div className="flex w-full justify-between  md:gap-4 gap-0 lg:gap-0 flex-row md:flex-col lg:flex-row ">
        <div className=" w-full flex gap-3 ">
          <div className="grid  h-[78px] w-[78px] md:h-[131px] md:w-[131px] lg:h-[78px] lg:w-[78px]  shrink-0 place-items-center overflow-hidden rounded-[4px]">
            <img
              src={Satisfaction}
              className="h-full w-full  object-contain"
              alt=""
            />
          </div>
          <div className=" hidden md:flex flex-col gap-4 items-start justify-center lg:hidden">
            <h4 className="font-[400] text-[18px] items-end font-gilroySemiBold leading-[110.00000000000001%] tracking-[0.6px] text-LargeText" >30-day hassle-free returns </h4>
            <span className="font-[400] text-[18px] items-end font-gilroyRegular leading-[110.00000000000001%] tracking-[0.6px] text-LargeText" >If you're not totally in love with the product, we will refund you 100%.</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row lg:flex-col   w-full items-end justify-center md:justify-between lg:justify-center gap-2 ">
          <span className="flex w-fit rounded-[3px] bg-Active px-2 py-[5px] md:py-2 lg:py-[5px] font-[400] text-[12px] md:text-[16px] lg:text-[12px] font-gilroyMedium   leading-[100%] -tracking-[5%] text-White">
            As low as {formatPrice(monthlyPrice)}/mo
          </span>

          <p className=" flex gap-2 items-end  justify-center">
            <span className="font-[400] text-[18px] md:text-[22px] lg:text-[18px] items-end font-gilroyMedium line-through   leading-[25px] tracking-[0.25%] text-RevPrice" >{formatPrice(summary.compareAtTotal)} </span>
            <span className="font-[400] text-[24px] md:text-[28px] lg:text-[24px] items-end font-gilroyBold   leading-[32px] -tracking-[0.13%] text-Active">{formatPrice(summary.total)}</span>
          </p>
        </div>
      </div>

      {summary.savings > 0 && (
        <span className="font-[400] text-[12px] md:text-[14px] lg:text-[12px] items-end font-gilroySemiBold   leading-[100%] text-center -tracking-[0.06%] text-ActiveBR">
          Congrats! You’re saving {formatPrice(summary.savings)} on your security bundle!
        </span>
      )}
    </div>
  );
}
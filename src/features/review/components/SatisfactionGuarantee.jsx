import Satisfaction from "../../../assets/images/shapping/Satisfaction.png";
import { formatPrice } from "../../bundle-builder/utils/bundleHelpers";

export default function SatisfactionGuarantee({ summary }) {
  const monthlyPrice = summary.total / 12;

  return (
    <div className="flex flex-col w-full justify-between gap-3 my-2  ">
      <div className="flex w-full justify-between ">
        <div className="grid h-[78px] w-[78px] shrink-0 place-items-center overflow-hidden rounded-[4px]">
          <img
            src={Satisfaction}
            className="h-full w-full  object-contain"
            alt=""
          />
        </div>

        <div className="flex w-fit flex-col items-end justify-center gap-2 ">
          <span className="flex w-fit rounded-[3px] bg-Active px-2 py-[5px] font-[400] text-[12px] font-gilroyMedium   leading-[100%] -tracking-[5%] text-White">
            As low as {formatPrice(monthlyPrice)}/mo
          </span>

          <p className=" flex gap-2 items-center justify-center">
            <span className="font-[400] text-[18px] items-end font-gilroyMedium line-through   leading-[20px] tracking-[0.25%] text-RevPrice" >{formatPrice(summary.compareAtTotal)} </span>
            <span className="font-[400] text-[24px] items-end font-gilroyBold   leading-[32px] -tracking-[0.13%] text-Active">{formatPrice(summary.total)}</span>
          </p>
        </div>
      </div>

      {summary.savings > 0 && (
        <span className="font-[400] text-[12px] items-end font-gilroySemiBold   leading-[100%] text-center -tracking-[0.06%] text-ActiveBR">
          Congrats! You’re saving {formatPrice(summary.savings)} on your security bundle!
        </span>
      )}
    </div>
  );
}
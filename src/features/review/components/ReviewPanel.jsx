import { useState } from "react";
import products from "../../bundle-builder/data/products.json";
import { useBundle } from "../../bundle-builder/hooks/useBundle";
import { calculateOrderSummary, getReviewRows } from "../../bundle-builder/utils/bundleHelpers";
import ReviewSection from "./ReviewSection";
import ShippingInfo from "./ShippingInfo";
import SatisfactionGuarantee from "./SatisfactionGuarantee";
import CheckoutButton from "../../checkout/components/CheckoutButton";
import { saveBundle } from "../../../services/storageService";

const sectionNames = {
  cameras: "Cameras",
  plans: "plan",
  sensors: "Sensors",
  accessories: "Accessories"
};

export default function ReviewPanel() {
  const { state } = useBundle();
  const [saved, setSaved] = useState(false);
  const rows = getReviewRows(products, state.selections);
  const saveCurrentBundle = () => {
    const didSave = saveBundle(state);
    setSaved(didSave);
  };
  const summary = calculateOrderSummary(products, state.selections);
const itemCount = rows.reduce(
  (sum, section) => sum + section.items.reduce((s, item) => s + item.quantity, 0),
  0
);
  return (
    <aside className="sticky top-[15px]  md:rounded-t-[10px] md:rounded-b-[0px] lg:rounded-t-[10px] lg:rounded-b-[10px]   bg-sectionColor  py-[15px] shadow-[0_8px_30px_#1b2c4410]">
      <div className="flex flex-col md:px-[20px]  md:pt-[20px] pb-[31px] lg:pt-0 px-0 lg:px-0 md:flex-row lg:flex-col justify-betwee gap-0 lg:gap-0  md:gap-[52px] w-full overflow-hidden">
        <div className="">
          <div className=" w-full md:hidden lg:flex flex  px-[15px]">
            <p className="font-[400] text-[10px]  sm:text-[12px] font-gilroyMedium uppercase  leading-[100%] tracking-[1.6px] text-smallText ">Review</p>
          </div>
          <div className="flex  flex-col  pt-5 md:pt-0 lg:pt-5 gap-[10px]   px-5  ">
            <div className=" flex flex-col gap-[5px] ">
              <h2 className="font-[400] text-[22px] md:text-[28px] lg:text-[22px] font-gilroySemiBold   leading-[100%] tracking-[0.6px] text-Border">Your security system</h2>
              <p className="font-[400] text-[12px]  md:text-[16px] lg:text-[14px] font-gilroyMedium leading-[130%] tracking-[0.6px] text-Border/75 ">Review your personalized protection system designed to keep what matters most safe.</p>
            </div>
            <div className="h-[1px] w-full bg-QunMButtonT" />
            <div className="grid gap-3  ">
              {rows.length ? rows.map((section) => (
                <ReviewSection
                  key={section.category}
                  title={sectionNames[section.category] ?? section.category}
                  items={section.items}
                />
              )) : <div className=" w-full flex justify-center items-center text-center font-[400] p-3 text-[12px] font-gilroyMedium   leading-[100%] tracking-[0px] text-smallText/70">Your bundle is empty. Add products to get started.</div>}
            </div>
          </div>
          <ShippingInfo isFree={summary.isFreeShipping} cost={summary.shippingCost} />
        </div>
        <div className=" px-5">
          <SatisfactionGuarantee summary={summary} />
          <div className="flex flex-col gap-2">
            <CheckoutButton total={summary.total} itemCount={itemCount}  />
            <button className="flex  underline text-center justify-center " type="button" onClick={saveCurrentBundle}>
              <span className="font-[400] text-[12px] md:text-[14px] items-end font-gilroyRegularItalic  leading-[120%] -tracking-[0.02%] text-smallText">{saved ? "System saved" : "Save my system for later"}</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
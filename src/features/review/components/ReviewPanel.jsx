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
  plans: "Protection plan",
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
  console.log(calculateOrderSummary)

  return (
    <aside className="sticky top-[15px] sm:rounded-[10px]  bg-sectionColor px-[15px] sm:px-5 py-[15px] shadow-[0_8px_30px_#1b2c4410]">
      <div className=" w-full ">
        <p className="font-[400] text-[10px]  sm:text-[12px] font-gilroyMedium uppercase  leading-[100%] tracking-[1.6px] text-smallText ">Review</p>
      </div>
      <div className="flex flex-col pt-5 gap-[10px]  ">
        <div className=" flex flex-col gap-[5px]">
          <h2 className="font-[400] text-[22px] font-gilroySemiBold   leading-[100%] tracking-[0.6px] text-Border">Your security system</h2>
          <p className="font-[400] text-[12px]  sm:text-[14px] font-gilroyMedium leading-[130%] tracking-[0.6px] text-Border/75 ">Review your personalized protection system designed to keep what matters most safe.</p>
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
      <ShippingInfo total={summary.subtotal} limit={100} />
      <SatisfactionGuarantee  summary={summary} />

      <div className="flex flex-col ">
        <CheckoutButton />
        <button className="flex  underline text-center justify-center font-[400] !text-[12px] !sm:text-[14px] items-end font-gilroyRegularItalic   leading-[120%] -tracking-[0.02%] text-smallText" type="button" onClick={saveCurrentBundle}>
           {saved ? "System saved" : "Save my system for later"}
        </button>
      </div>
    </aside>
  );
}
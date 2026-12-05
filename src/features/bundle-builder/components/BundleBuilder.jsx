import Camera from "../../../assets/icons/cameras.svg";
import Package from "../../../assets/icons/protection.svg";
import Radio from "../../../assets/icons/sensors.svg";
import ShieldCheck from "../../../assets/icons/plan.svg";
import products from "../data/products.json";
import { useBundle } from "../hooks/useBundle";
import { getSelectedCount } from "../utils/bundleHelpers";
import ProductGrid from "./ProductGrid";
import Accordion from "../../../shared/components/ui/Accordion";

const steps = [
  { id: "cameras", title: "Choose your cameras", Icon: Camera },
  { id: "plans", title: "Choose your plan", Icon: ShieldCheck },
  { id: "sensors", title: "Choose your sensors", Icon: Radio },
  { id: "accessories", title: "Add extra protection", Icon: Package },
];

export default function BundleBuilder() {
  const { state, dispatch } = useBundle();
  const setStep = (id) => dispatch({ type: "SET_ACTIVE_STEP", payload: id });

  return (
    <section className="min-w-0 ">
      <div className="w-full  md:hidden   my-[20px] ">
        <h2 className="font-[400] text-[31.88px] font-gilroyBold  leading-[110.00000000000001%] text-center -tracking-[0.06px] text-LargeText">Let’s get started!</h2>
      </div>
      <div className="grid   ">
        {steps.map((step, index) => {
          const open = state.activeStep === step.id;
          const next = steps[index + 1];
          const count = getSelectedCount(products[step.id] ?? [], state.selections);

          return (
            <Accordion
              key={step.id}
              open={open}
              onToggle={() => setStep(open ? null : step.id)}
              stepNumber={index + 1}
              totalSteps={steps.length}
              count={count}
              header={
                <div className="flex items-center   justify-between gap-3   ">
                  <div className="">
                    <div className={`min-w-0 flex gap-2 items-center`}>
                      <img
                        src={step.Icon}
                        alt=""
                        className="h-5 w-5 md:h-[30px] md:w-[30px] lg:w-5  lg:h-5  shrink-0"
                      />
                      <span className="block font-[400] text-[18px] lg:text-[22px] md:text-[28px] font-gilroySemiBold  leading-[100%] tracking-[0px] text-LargeText ">
                        {step.title}
                      </span>
                    </div>
                  </div>
                </div>
              }
            >
              <ProductGrid products={products[step.id] ?? []} />

              {next && (
                <div className="flex justify-center  pt-[12px]">
                  <button
                    type="button"
                    onClick={() => setStep(next.id)}
                    className="rounded-[7px] border border-Active px-6 py-[5px]  hover:bg-brand-soft"
                  >
                    <span className="font-[400] text-[16px]  sm:text-[18px] font-gilroySemiBold  leading-[24px] tracking-[0px] text-Active ">
                      Next: {next.title}
                    </span>
                  </button>
                </div>
              )}
            </Accordion>
          );
        })}
      </div>
    </section>
  );
}
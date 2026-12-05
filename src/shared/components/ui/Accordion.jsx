import { FaCaretDown } from "react-icons/fa";
export default function Accordion({ open, onToggle, header, children, stepNumber,
  totalSteps, count }) {
  return (
    <section
      className={`overflow-hidden  flex flex-col gap-[5px]  transition-colors duration-300  ${open ? "border-brand bg-sectionColor rounded-[10px]" : "border-line bg-white"
        }`}
    >
      <div className={`pl-[15px] transition-[padding] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none sm:pt-[13px] ${open ? "pt-3" : "pt-0"
        }`}>
        <span className="flex font-[400] text-[10px] sm:text-[12px] font-gilroyMedium uppercase  leading-[100%] tracking-[1.6px] text-smallText ">
          Step {stepNumber} of {totalSteps}
        </span>
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`flex w-full items-center text-left px-[15px] py-[20px] border-Border border-t-[0.5px] ${open ? "border-b-[0px]" : "border-b-[0.5px]"}   `}
      >
        <div className="min-w-0 flex-1 ">{header}</div>
        <div className=" flex gap-[4px]  ">
          {open && (
            <span className="font-[400] text-[14px] font-gilroyMedium leading-[16px] tracking-[0px] text-Active ">{count} selected </span>
          )}
          <FaCaretDown
            className={`shrink-0  flex text-lg text-Active transition-transform duration-300 ${open ? "rotate-180" : ""
              }`}
          />
        </div>

      </button>
      <div
        aria-hidden={!open}
        inert={!open}
        className={`grid   transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`px-[15px] pb-5 transition-[opacity,transform] ease-out motion-reduce:transition-none ${open
              ? "translate-y-0 opacity-100 delay-100 duration-500"
              : "-translate-y-2 opacity-0 duration-200"
              }`}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
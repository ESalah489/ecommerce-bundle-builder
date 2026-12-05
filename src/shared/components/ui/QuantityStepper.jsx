import { Minus, Plus } from "lucide-react";

export default function QuantityStepper({
  value = 0,
  onChange,
  compact = false,
  ariaLabel = "Quantity",
  className,
}) {
  return (
    <div
      aria-label={ariaLabel}
      className={`flex w-full min-w-0  items-center gap-1  justify-between rounded-[5px] p-1 ${compact ? "gap-px p-[2px]" : ""
        }`}
    >
      <button
        type="button"
        aria-label={`Decrease ${ariaLabel}`}
        disabled={value <= 0}
        onClick={() => onChange(Math.max(0, value - 1))}
        className={` ${className} grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border-2  border-ButtonBR text-QunMButtonT disabled:cursor-not-allowed`}
      >
        <Minus size={14} />
      </button>

      <span
        aria-live="polite"
        className="w-5 shrink-0 text-center font-[400] text-[14px]  sm:text-[16px] font-gilroyMedium leading-[20px] text-LargeText"
      >
        {value}
      </span>

      <button
        type="button"
        aria-label={`Increase ${ariaLabel}`}
        onClick={() => onChange(value + 1)}
        className={` ${className} grid h-5 w-5 shrink-0 place-items-center rounded-[5px] border-0 bg-QunPButtonBG text-QunPButtonT`}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
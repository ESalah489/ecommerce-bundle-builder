import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../../../shared/components/ui/Button";
import { formatPrice } from "../../bundle-builder/utils/bundleHelpers";

export default function CheckoutButton({ total = 0, itemCount = 0 }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleDone = () => {
    setOpen(false);
    toast.success("Your system is ready. Checkout is not connected yet.");
  };

  return (
    <>
      <Button
        variant="primary"
        className="items-end gap-2 px-[16px] py-[13px] font-ttNormsRegular text-[17px] font-[400] leading-[100%] tracking-[0] text-White"
        type="button"
        onClick={() => setOpen(true)}
      >
        Checkout
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-20 grid place-items-center bg-[#15203380] p-5"
          role="presentation"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div
            className="relative w-full max-w-[390px] rounded-2xl bg-white p-[30px] text-center shadow-[0_20px_70px_#0003]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 grid h-[30px] w-[30px] place-items-center text-AfterDisPrice"
            >
              <X size={19} />
            </button>

            <h2 id="checkout-title" className="mb-2 mt-[13px] font-gilroyBold text-[21px]">
              You're ready to go!
            </h2>

            <p className="mb-4 text-[12px] leading-[1.6] text-AfterDisPrice">
              Payment and checkout services are not connected.
            </p>

            <div className="mb-5 flex items-center justify-between rounded-lg bg-sectionColor px-4 py-3 text-[14px]">
              <span>{itemCount} {itemCount === 1 ? "item" : "items"}</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <Button
              variant="primary"
              className="w-full gap-2 px-2 py-[6px] text-[17px] font-[400] leading-none tracking-normal text-White"
              type="button"
              onClick={handleDone}
            >
              Got it
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
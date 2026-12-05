import { useState } from "react";
import { X } from "lucide-react";
import Button from "../../../shared/components/ui/Button";

export default function CheckoutButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="primary"
        className=" py-[13px] px-[16px] gap-2  font-[400] text-[17px] items-end font-ttNormsRegular  leading-[100%] tracking-[0] text-White "
        type="button"
        onClick={() => setOpen(true)}
      >
        Checkout
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-20 grid place-items-center bg-[#15203380] p-5"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div
            className="relative w-full max-w-[390px] rounded-2xl bg-white p-[30px] text-center shadow-[0_20px_70px_#0003]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            <Button
              variant="secondary"
              className="modal-close absolute right-3 top-3 grid h-[30px] w-[30px] place-items-center border-0 bg-transparent p-0 "
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <X size={19} />
            </Button>

            <h2
              id="checkout-title"
              className="mb-2 mt-[13px] font-manrope text-[21px] font-gilroyBold"
            >
              You're ready to go!
            </h2>

            <p className="mb-5 text-[12px] leading-[1.6] text-AfterDisPrice">
              Payment and checkout services are not connected.
            </p>

            <Button
              variant="primary"
              className="gap-2 px-2 py-[6px] text-[17px] font-[400] leading-none tracking-normal text-White"
              type="button"
              onClick={() => setOpen(false)}
            >
              Got it
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
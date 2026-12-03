import { Building2, Home, MessageCircle, Phone } from "lucide-react";

export function CustomerFloatingActions() {
  return (
    <>
      <aside
        aria-label="WhatsApp"
        className="fixed bottom-3 left-3 z-50 flex size-[60px] items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-xl sm:bottom-[10px] sm:left-[35px]"
      >
        <MessageCircle className="size-9" strokeWidth={2.5} aria-hidden="true" />
        <Phone
          className="absolute size-4 fill-current stroke-[#25D366]"
          aria-hidden="true"
        />
        <span className="sr-only">WhatsApp</span>
      </aside>

      <aside
        aria-label="Which property to protect"
        className="fixed bottom-3 right-3 z-50 w-[300px] max-w-[calc(100vw_-_5.5rem)] rounded-xl bg-[#737373] p-2.5 text-white shadow-xl sm:bottom-[10px] sm:right-[25px]"
      >
        <p className="text-center text-[13px] font-bold leading-5">WHICH PROPERTY TO PROTECT?</p>
        <div className="mt-1.5 grid grid-cols-2 gap-1">
          <div className="flex h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#0B66D9] px-2 text-[15px] font-semibold">
            <Home className="size-4 shrink-0" aria-hidden="true" />
            HOME
          </div>
          <div className="flex h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#0B66D9] px-2 text-[15px] font-semibold">
            <Building2 className="size-4 shrink-0" aria-hidden="true" />
            BUSINESS
          </div>
        </div>
      </aside>
    </>
  );
}

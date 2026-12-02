import { LIVE_SALES } from "@/lib/config";

export function DemoBanner() {
  if (LIVE_SALES) return null;
  return (
    <div className="bg-brand-ink px-4 py-1.5 text-center text-[11px] font-medium text-white/90 sm:text-xs">
      Demo store — products, prices and availability are sample data, not real inventory. Orders sent are test enquiries.
    </div>
  );
}

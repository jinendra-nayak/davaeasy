import Image from "next/image";
import type { DosageForm, Product } from "@/lib/types";

const TINTS = ["#dff0e7", "#e6f1fb", "#fdf0dc", "#efe9fb", "#fde7e7", "#e3f4ef", "#f3f0e2", "#e8eef9", "#e7f3e3"];

/** Stylised pack illustration used while no product photography exists. */
function Art({ form, brand }: { form: DosageForm; brand: string }) {
  const g = "#0b7a55";
  const label = brand.toUpperCase().slice(0, 14);
  switch (form) {
    case "Tablet":
    case "Capsule":
      return (
        <g>
          <rect x="52" y="70" width="96" height="62" rx="10" fill="#fff" stroke="#cfe0d7" />
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
            <ellipse key={`${r}${c}`} cx={70 + c * 20} cy={86 + r * 18} rx={form === "Capsule" ? 8 : 7} ry={7} fill={form === "Capsule" ? "#f3b94a" : "#e8f3ee"} stroke={g} strokeOpacity=".35" />
          )))}
          <rect x="52" y="132" width="96" height="14" rx="4" fill={g} />
          <text x="100" y="142" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="700" letterSpacing=".5">{label}</text>
        </g>
      );
    case "Syrup":
      return (
        <g>
          <rect x="88" y="52" width="24" height="16" rx="3" fill={g} />
          <path d="M84 68h32v10c10 6 14 14 14 24v40a8 8 0 0 1-8 8H78a8 8 0 0 1-8-8v-40c0-10 4-18 14-24z" fill="#fff" stroke="#cfe0d7" />
          <rect x="72" y="98" width="56" height="40" rx="4" fill="#f3b94a" fillOpacity=".25" />
          <text x="100" y="121" textAnchor="middle" fontSize="7" fill={g} fontWeight="700">{label}</text>
        </g>
      );
    case "Ointment":
    case "Gel":
      return (
        <g>
          <path d="M82 52h36l4 14H78z" fill={g} />
          <path d="M78 66h44l-6 80H84z" fill="#fff" stroke="#cfe0d7" />
          <rect x="86" y="92" width="28" height="30" rx="4" fill={g} fillOpacity=".12" />
          <text x="100" y="111" textAnchor="middle" fontSize="6.5" fill={g} fontWeight="700">{label.slice(0, 9)}</text>
          <rect x="80" y="144" width="40" height="5" rx="2" fill="#cfe0d7" />
        </g>
      );
    case "Drops":
    case "Spray":
      return (
        <g>
          <path d="M93 46h14v22H93z" fill={g} />
          <ellipse cx="100" cy="46" rx="10" ry="6" fill="#0a6a4a" />
          <rect x="82" y="68" width="36" height="12" rx="3" fill="#cfe0d7" />
          <rect x="76" y="80" width="48" height="64" rx="10" fill="#fff" stroke="#cfe0d7" />
          <rect x="82" y="100" width="36" height="26" rx="4" fill={g} fillOpacity=".12" />
          <text x="100" y="117" textAnchor="middle" fontSize="6.5" fill={g} fontWeight="700">{label.slice(0, 9)}</text>
        </g>
      );
    case "Sachet":
      return (
        <g>
          <rect x="68" y="58" width="64" height="84" rx="4" fill="#fff" stroke="#cfe0d7" />
          <path d="M68 66h64M68 134h64" stroke="#cfe0d7" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="16" fill={g} fillOpacity=".12" />
          <path d="M100 90v20M90 100h20" stroke={g} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "Device":
      return (
        <g>
          <rect x="62" y="64" width="76" height="80" rx="14" fill="#fff" stroke="#cfe0d7" />
          <rect x="72" y="74" width="56" height="30" rx="6" fill="#0f2a22" />
          <path d="M78 92h8l4-9 6 14 4-8h12" stroke="#4ade80" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="100" cy="124" r="9" fill={g} />
        </g>
      );
    default:
      return (
        <g>
          <rect x="56" y="76" width="88" height="62" rx="6" fill="#fff" stroke="#cfe0d7" />
          <rect x="56" y="76" width="88" height="14" rx="6" fill={g} />
          <path d="M100 102v24M88 114h24" stroke={g} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
  }
}

export function ProductVisual({ product, categoryIndex = 0, sizes = "(min-width:1024px) 25vw, 50vw", priority = false }: {
  product: Pick<Product, "name" | "imageUrl" | "dosageForm" | "brand">;
  categoryIndex?: number;
  sizes?: string;
  priority?: boolean;
}) {
  if (product.imageUrl) {
    return (
      <div className="relative h-full w-full bg-white flex items-center justify-center p-2.5">
        <Image src={product.imageUrl} alt={product.name} fill sizes={sizes} priority={priority} className="object-contain p-2" />
      </div>
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ background: `radial-gradient(circle at 30% 20%, #fff 0%, ${TINTS[categoryIndex % TINTS.length]} 70%)` }}>
      <svg viewBox="40 36 120 120" role="img" aria-label={`${product.name} (illustration)`} className="h-[92%] w-[92%] drop-shadow-[0_10px_14px_rgba(16,32,26,0.12)]">
        <Art form={product.dosageForm} brand={product.brand} />
      </svg>
    </div>
  );
}

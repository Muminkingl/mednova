import { cn } from "@/lib/utils";

// Temporary MedNova mark — swap the SVG here when the final logo arrives.
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary shadow-sm">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-5 text-primary-foreground"
          aria-hidden="true"
        >
          {/* "MN" monogram drawn as a pulse-cross hybrid */}
          <path
            d="M5 16V9l4 4.5L13 9v7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12h1.6M20.5 12H19M19 12v-1M19 12v1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8.5 19.5h7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-tight text-foreground">
          MedNova
        </span>
        <span className="text-[10px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Medical Equipment
        </span>
      </span>
    </span>
  );
}

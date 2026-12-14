import { NoiseOverlay } from "@/components/cloud/noise-overlay";
import { Drift } from "@/components/motion/drift";

export function CloudBackground() {
  return (
    <div aria-hidden className="sky pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Drift className="cloud-bank" duration={30} />
      <Drift className="cloud-bank cloud-near" duration={19} />
      <NoiseOverlay />
    </div>
  );
}

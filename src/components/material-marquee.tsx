import { useState } from "react";
import { Pause, Play } from "lucide-react";

const text = "BRASS ✦ WIRE ✦ WOOD ✦ ALUMINIUM ✦ HOME DÉCOR ✦ WHOLESALE ✦ EXPORT";

export function MaterialMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="material-marquee relative overflow-hidden bg-accent text-accent-foreground" role="region" aria-label="Materials and wholesale collection">
      <div className="overflow-hidden pr-14">
        <div data-marquee-track data-paused={paused} className="flex w-max py-4 text-xs font-semibold tracking-[0.18em]">
          {[0, 1].map((copy) => <span key={copy} aria-hidden={copy === 1 ? true : undefined} className="shrink-0 whitespace-nowrap pr-12">{text} <span aria-hidden="true">✦</span></span>)}
        </div>
      </div>
      <button type="button" className="absolute inset-y-0 right-0 flex w-12 items-center justify-center bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px]" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play material marquee" : "Pause material marquee"}>
        {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
    </div>
  );
}
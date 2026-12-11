"use client";

import { useEffect, useRef } from "react";

export default function AdUnit({
  slot = "6304951178",
  format = "autorelaxed",
  layout,
  layoutKey,
  textAlign,
  fullWidthResponsive = false,
}) {
  const requested = useRef(false);

  useEffect(() => {
    if (requested.current) return;
    requested.current = true;
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
  }, []);

  return (
    <ins
      className="adsbygoogle ad-slot"
      style={{ display: "block", textAlign }}
      data-ad-layout={layout}
      data-ad-layout-key={layoutKey}
      data-ad-format={format}
      data-full-width-responsive={
        fullWidthResponsive ? "true" : undefined
      }
      data-ad-client="ca-pub-7950440884088062"
      data-ad-slot={slot}
    />
  );
}

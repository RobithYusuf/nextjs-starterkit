"use client";

import type JsVectorMap from "jsvectormap";
import type { Marker } from "jsvectormap";
import { useEffect, useRef } from "react";
import "jsvectormap/dist/jsvectormap.css";

/**
 * World map with a dot for each marker. The colors, which follow the theme, are
 * in `globals.css` (`.jvm-*`). Pass a constant or memoized `markers` array:
 * a new array draws the map again.
 */
export default function CountryMap({ markers }: { markers: Marker[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let map: JsVectorMap | undefined;
    let isCancelled = false;

    // The library needs `window`, and the map file needs the library.
    const drawMap = async () => {
      const { default: VectorMap } = await import("jsvectormap");
      await import("jsvectormap/dist/maps/world.js");
      if (isCancelled) return;
      map = new VectorMap({
        selector: container,
        map: "world",
        markers,
        markerStyle: { initial: { r: 4, strokeWidth: 1, strokeOpacity: 1 } },
        zoomButtons: false,
        zoomOnScroll: false,
      });
    };
    // The numbers next to the map tell the same story, so do without it.
    drawMap().catch((error) => console.error("Could not draw the map", error));

    return () => {
      isCancelled = true;
      map?.destroy();
      container.replaceChildren();
    };
  }, [markers]);

  return <div ref={containerRef} aria-hidden="true" className="h-full" />;
}

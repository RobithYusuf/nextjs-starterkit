// jsvectormap ships without types. This covers the options the template uses.
declare module "jsvectormap" {
  type ElementStyle = {
    initial?: Record<string, string | number>;
    hover?: Record<string, string | number>;
    selected?: Record<string, string | number>;
    selectedHover?: Record<string, string | number>;
  };

  export type Marker = {
    name: string;
    /** Latitude and longitude. */
    coords: [number, number];
    style?: ElementStyle;
  };

  export type MapOptions = {
    selector: string | HTMLElement;
    map?: string;
    markers?: Marker[];
    markerStyle?: ElementStyle;
    regionStyle?: ElementStyle;
    zoomButtons?: boolean;
    zoomOnScroll?: boolean;
  };

  export default class JsVectorMap {
    constructor(options: MapOptions);
    destroy(): void;
  }
}

declare module "jsvectormap/dist/maps/world.js";

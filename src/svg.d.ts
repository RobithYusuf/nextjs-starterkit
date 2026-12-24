// `.svg` files are compiled to React components by SVGR (see next.config.ts).
declare module "*.svg" {
  import type { FC, SVGProps } from "react";
  const Icon: FC<SVGProps<SVGSVGElement>>;
  export default Icon;
}

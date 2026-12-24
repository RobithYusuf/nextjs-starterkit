import Image from "next/image";
import { siteConfig } from "@/config/site";

/** Full logo; switches between the light and dark file with the theme. */
export default function Logo({
  width = 150,
  height = 32,
}: {
  width?: number;
  height?: number;
}) {
  return (
    <>
      <Image
        className="dark:hidden"
        src={siteConfig.logo.light}
        alt={siteConfig.name}
        width={width}
        height={height}
      />
      <Image
        className="hidden dark:block"
        src={siteConfig.logo.dark}
        alt={siteConfig.name}
        width={width}
        height={height}
      />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import GridShape from "@/components/common/GridShape";
import ThemeTogglerTwo from "@/components/common/ThemeTogglerTwo";
import { siteConfig } from "@/config/site";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative z-1 bg-white p-6 sm:p-0 dark:bg-gray-900">
      <div className="relative flex min-h-[calc(100dvh-3rem)] w-full flex-col justify-center sm:min-h-dvh lg:h-dvh lg:flex-row dark:bg-gray-900">
        {children}
        <div className="hidden h-full w-full items-center bg-brand-950 lg:grid lg:w-1/2 dark:bg-white/5">
          <div className="relative z-1 flex items-center justify-center">
            <GridShape />
            <div className="flex max-w-xs flex-col items-center">
              <Link href="/" className="mb-4 block">
                <Image
                  width={231}
                  height={48}
                  src={siteConfig.logo.auth}
                  alt={siteConfig.name}
                />
              </Link>
              <p className="text-center text-gray-400 dark:text-white/60">
                {siteConfig.description}
              </p>
            </div>
          </div>
        </div>
        <div className="fixed right-6 bottom-6 z-50 hidden sm:block">
          <ThemeTogglerTwo />
        </div>
      </div>
    </main>
  );
}

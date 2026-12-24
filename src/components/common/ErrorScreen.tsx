import Image from "next/image";
import type { ReactNode } from "react";
import GridShape from "@/components/common/GridShape";
import { siteConfig } from "@/config/site";

interface ErrorScreenProps {
  /** Picks `public/images/error/{code}.svg` and its dark version. */
  code: "404" | "500" | "503";
  message: string;
  /** Link or button below the message. */
  children: ReactNode;
}

export const errorActionClasses =
  "inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3.5 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200";

/** Full-page error message. */
export default function ErrorScreen({
  code,
  message,
  children,
}: ErrorScreenProps) {
  return (
    <main className="relative z-1 flex min-h-screen flex-col items-center justify-center overflow-hidden p-6">
      <GridShape />
      <div className="mx-auto w-full max-w-[242px] text-center sm:max-w-[472px]">
        <h1 className="mb-8 text-title-md font-bold text-gray-800 xl:text-title-2xl dark:text-white/90">
          ERROR
        </h1>
        <Image
          src={`/images/error/${code}.svg`}
          alt={code}
          className="dark:hidden"
          width={472}
          height={152}
        />
        <Image
          src={`/images/error/${code}-dark.svg`}
          alt={code}
          className="hidden dark:block"
          width={472}
          height={152}
        />
        <p className="mt-10 mb-6 text-base text-gray-700 sm:text-lg dark:text-gray-400">
          {message}
        </p>
        {children}
      </div>
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-sm text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} - {siteConfig.name}
      </p>
    </main>
  );
}

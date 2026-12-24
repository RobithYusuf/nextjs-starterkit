import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeftIcon } from "@/icons";

interface AuthCardProps {
  title: string;
  description: string;
  backLink?: { href: string; label: string };
  footer: { text: string; href: string; label: string };
  children: ReactNode;
}

/** Shared frame of the sign-in, sign-up and reset-password pages. */
export default function AuthCard({
  title,
  description,
  backLink = { href: "/", label: "Back to dashboard" },
  footer,
  children,
}: AuthCardProps) {
  return (
    <div className="no-scrollbar flex w-full flex-1 flex-col overflow-y-auto lg:w-1/2">
      <div className="mx-auto mb-5 w-full max-w-md sm:pt-10">
        <Link
          href={backLink.href}
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon aria-hidden="true" />
          {backLink.label}
        </Link>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center pb-6">
        <div className="mb-5 sm:mb-8">
          <h1 className="mb-2 text-title-sm font-semibold text-gray-800 sm:text-title-md dark:text-white/90">
            {title}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>
        {children}
        <p className="mt-5 text-center text-sm font-normal text-gray-700 sm:text-start dark:text-gray-400">
          {footer.text}{" "}
          <Link
            href={footer.href}
            className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
          >
            {footer.label}
          </Link>
        </p>
      </div>
    </div>
  );
}

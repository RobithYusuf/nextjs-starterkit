"use client";

import Image from "next/image";
import EditButton from "@/components/user-profile/EditButton";
import EditProfileModal from "@/components/user-profile/EditProfileModal";
import { socialLinks } from "@/components/user-profile/socialLinks";
import { useModal } from "@/hooks/useModal";
import type { User } from "@/lib/auth";

export default function UserMetaCard({ user }: { user: User }) {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <div className="rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex w-full flex-col items-center gap-6 xl:flex-row">
          <div className="h-20 w-20 overflow-hidden rounded-full border border-gray-200 dark:border-gray-800">
            <Image width={80} height={80} src={user.avatar} alt="" />
          </div>
          <div className="order-3 xl:order-2">
            <h4 className="mb-2 text-center text-lg font-semibold text-gray-800 xl:text-left dark:text-white/90">
              {user.firstName} {user.lastName}
            </h4>
            <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user.role}
              </p>
              <div className="hidden h-3.5 w-px bg-gray-300 xl:block dark:bg-gray-700" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user.location}
              </p>
            </div>
          </div>
          <div className="order-2 flex grow items-center gap-2 xl:order-3 xl:justify-end">
            {socialLinks.map(({ name, label, href, icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
              >
                <svg
                  aria-hidden="true"
                  className="fill-current"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d={icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>
        <EditButton subject="profile" onClick={openModal} />
      </div>
      <EditProfileModal user={user} isOpen={isOpen} onClose={closeModal} />
    </div>
  );
}

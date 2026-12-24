"use client";

import DetailList from "@/components/user-profile/DetailList";
import EditButton from "@/components/user-profile/EditButton";
import EditProfileModal from "@/components/user-profile/EditProfileModal";
import { useModal } from "@/hooks/useModal";
import type { User } from "@/lib/auth";

export default function UserInfoCard({ user }: { user: User }) {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <div className="rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h4 className="mb-4 text-lg font-semibold text-gray-800 lg:mb-6 dark:text-white/90">
            Personal Information
          </h4>
          <DetailList
            items={[
              { label: "First Name", value: user.firstName },
              { label: "Last Name", value: user.lastName },
              { label: "Email address", value: user.email },
              { label: "Phone", value: user.phone },
              { label: "Bio", value: user.role },
            ]}
          />
        </div>
        <EditButton subject="personal information" onClick={openModal} />
      </div>
      <EditProfileModal user={user} isOpen={isOpen} onClose={closeModal} />
    </div>
  );
}

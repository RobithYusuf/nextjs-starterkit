"use client";

import DetailList from "@/components/user-profile/DetailList";
import EditButton from "@/components/user-profile/EditButton";
import EditModal, { EditFields } from "@/components/user-profile/EditModal";
import { useModal } from "@/hooks/useModal";

// Sample data.
const address = [
  { name: "country", label: "Country", value: "United States" },
  {
    name: "city",
    label: "City/State",
    value: "Phoenix, Arizona, United States.",
  },
  { name: "postalCode", label: "Postal Code", value: "ERT 2489" },
  { name: "taxId", label: "TAX ID", value: "AS4568384" },
];

export default function UserAddressCard() {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <div className="rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h4 className="mb-4 text-lg font-semibold text-gray-800 lg:mb-6 dark:text-white/90">
            Address
          </h4>
          <DetailList items={address} />
        </div>
        <EditButton subject="address" onClick={openModal} />
      </div>
      <EditModal isOpen={isOpen} onClose={closeModal} title="Edit Address">
        <EditFields
          fields={address.map(({ name, label, value }) => ({
            name,
            label,
            defaultValue: value,
          }))}
        />
      </EditModal>
    </div>
  );
}

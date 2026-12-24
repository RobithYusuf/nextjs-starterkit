import EditModal, { EditFields } from "@/components/user-profile/EditModal";
import { socialLinks } from "@/components/user-profile/socialLinks";
import type { User } from "@/lib/auth";

interface EditProfileModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

export default function EditProfileModal({
  user,
  isOpen,
  onClose,
}: EditProfileModalProps) {
  return (
    <EditModal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Personal Information"
    >
      <EditFields
        title="Social Links"
        fields={socialLinks.map(({ name, label, href }) => ({
          name,
          label,
          type: "url",
          defaultValue: href,
        }))}
      />
      <EditFields
        title="Personal Information"
        fields={[
          {
            label: "First Name",
            name: "firstName",
            defaultValue: user.firstName,
          },
          { label: "Last Name", name: "lastName", defaultValue: user.lastName },
          {
            label: "Email Address",
            name: "email",
            type: "email",
            defaultValue: user.email,
          },
          {
            label: "Phone",
            name: "phone",
            type: "tel",
            defaultValue: user.phone,
          },
          {
            label: "Bio",
            name: "bio",
            defaultValue: user.role,
            isWide: true,
          },
        ]}
      />
    </EditModal>
  );
}

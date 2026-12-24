"use client";

import { type ReactNode, type SubmitEvent, useId } from "react";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

/** Modal with a heading, a form and the Close / Save buttons. */
export default function EditModal({
  isOpen,
  onClose,
  title,
  children,
}: EditModalProps) {
  const titleId = useId();

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: save `new FormData(event.currentTarget)`, e.g. with a server action.
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-4 max-w-[700px] p-4 lg:p-11"
    >
      <div className="px-2 pr-14">
        <h4
          id={titleId}
          className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90"
        >
          {title}
        </h4>
        <p className="mb-6 text-sm text-gray-500 lg:mb-7 dark:text-gray-400">
          Update your details to keep your profile up-to-date.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="custom-scrollbar max-h-[450px] space-y-7 overflow-y-auto px-2 pb-3">
          {children}
        </div>
        <div className="mt-6 flex items-center gap-3 px-2 lg:justify-end">
          <Button size="sm" variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button size="sm" type="submit">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}

interface EditField {
  label: string;
  name: string;
  defaultValue: string;
  type?: string;
  isWide?: boolean;
}

/** Two-column grid of labelled inputs with an optional heading. */
export function EditFields({
  title,
  fields,
}: {
  title?: string;
  fields: EditField[];
}) {
  const id = useId();
  return (
    <div>
      {title && (
        <h5 className="mb-5 text-lg font-medium text-gray-800 lg:mb-6 dark:text-white/90">
          {title}
        </h5>
      )}
      <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
        {fields.map(({ label, name, defaultValue, type, isWide }) => (
          <div key={name} className={cn(isWide && "lg:col-span-2")}>
            <Label htmlFor={`${id}-${name}`}>{label}</Label>
            <Input
              id={`${id}-${name}`}
              name={name}
              type={type}
              defaultValue={defaultValue}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

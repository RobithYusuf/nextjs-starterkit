"use client";
import ComponentCard from "../../common/ComponentCard";
import Button from "../../ui/button/Button";
import { Modal } from "../../ui/modal";
import Label from "../../form/Label";
import Input from "../../form/input/InputField";
import { useModal } from "@/hooks/useModal";
import { type SubmitEvent, useId } from "react";

export default function FormInModal() {
  const id = useId();
  const { isOpen, openModal, closeModal } = useModal();
  const handleSave = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: save the changes here.
    closeModal();
  };
  return (
    <ComponentCard title="Form In Modal">
      <Button size="sm" onClick={openModal}>
        Open Modal
      </Button>
      <Modal
        aria-label="Personal Information"
        isOpen={isOpen}
        onClose={closeModal}
        className="max-w-[584px] p-5 lg:p-10"
      >
        <form onSubmit={handleSave}>
          <h4 className="mb-6 text-lg font-medium text-gray-800 dark:text-white/90">
            Personal Information
          </h4>

          <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            <div className="col-span-1">
              <Label htmlFor={`${id}-firstName`}>First Name</Label>
              <Input
                id={`${id}-firstName`}
                name="firstName"
                type="text"
                placeholder="Emirhan"
              />
            </div>

            <div className="col-span-1">
              <Label htmlFor={`${id}-lastName`}>Last Name</Label>
              <Input
                id={`${id}-lastName`}
                name="lastName"
                type="text"
                placeholder="Boruch"
              />
            </div>

            <div className="col-span-1">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                placeholder="emirhanboruch55@gmail.com"
              />
            </div>

            <div className="col-span-1">
              <Label htmlFor={`${id}-phone`}>Phone</Label>
              <Input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                placeholder="+09 363 398 46"
              />
            </div>

            <div className="col-span-1 sm:col-span-2">
              <Label htmlFor={`${id}-bio`}>Bio</Label>
              <Input
                id={`${id}-bio`}
                name="bio"
                type="text"
                placeholder="Team Manager"
              />
            </div>
          </div>

          <div className="mt-6 flex w-full items-center justify-end gap-3">
            <Button size="sm" variant="outline" onClick={closeModal}>
              Close
            </Button>
            <Button size="sm" type="submit">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </ComponentCard>
  );
}

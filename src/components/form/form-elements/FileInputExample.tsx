"use client";
import ComponentCard from "@/components/common/ComponentCard";
import FileInput from "@/components/form/input/FileInput";
import Label from "@/components/form/Label";

export default function FileInputExample() {
  return (
    <ComponentCard title="File Input">
      <div>
        <Label htmlFor="file-input">Upload file</Label>
        <FileInput id="file-input" />
      </div>
    </ComponentCard>
  );
}

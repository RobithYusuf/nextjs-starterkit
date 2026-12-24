import type { ComponentProps } from "react";
import Input from "@/components/form/input/InputField";
import PasswordInput from "@/components/form/input/PasswordInput";
import Label from "@/components/form/Label";
import type { AuthFormState } from "@/lib/auth-validation";

interface AuthFieldProps extends Omit<ComponentProps<typeof Input>, "error"> {
  name: string;
  label: string;
  state: AuthFormState;
}

/** Required text field that shows the error its server action returned. */
export default function AuthField({
  name,
  label,
  type,
  state,
  hint,
  ...props
}: AuthFieldProps) {
  const error = state.errors?.[name];
  const fieldProps = {
    ...props,
    id: name,
    name,
    required: true,
    defaultValue: state.values?.[name],
    error: Boolean(error),
    hint: error ?? hint,
  };

  return (
    <div>
      <Label htmlFor={name}>
        {label}
        <span aria-hidden="true" className="text-error-500">
          *
        </span>
      </Label>
      {type === "password" ? (
        <PasswordInput {...fieldProps} />
      ) : (
        <Input type={type} {...fieldProps} />
      )}
    </div>
  );
}

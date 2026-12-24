import type { ComponentPropsWithRef, SubmitEvent } from "react";

interface FormProps extends Omit<ComponentPropsWithRef<"form">, "onSubmit"> {
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
}

/** A form handled in the browser: it never reloads the page. */
export default function Form({ onSubmit, ...props }: FormProps) {
  return (
    <form
      {...props}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(event);
      }}
    />
  );
}

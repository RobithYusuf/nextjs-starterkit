"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: ReactNode;
  showCloseButton?: boolean;
  isFullscreen?: boolean;
  /** Name for screen readers, when there is no visible heading to point to. */
  "aria-label"?: string;
  /** Id of the heading inside the modal. */
  "aria-labelledby"?: string;
}

export function Modal({ isOpen, ...props }: ModalProps) {
  // Mount the dialog only while it is open so its content starts fresh.
  return isOpen ? <ModalDialog {...props} /> : null;
}

/**
 * Built on the native <dialog>: the browser traps the focus, makes the page
 * behind it inert, and gives the focus back to the opener on close.
 */
function ModalDialog({
  onClose,
  children,
  className,
  showCloseButton = true,
  isFullscreen = false,
  ...ariaProps
}: Omit<ModalProps, "isOpen">) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    dialog?.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...ariaProps}
      onCancel={(event) => {
        // A file input inside the modal also fires a bubbling `cancel` event.
        if (event.target !== event.currentTarget) return;
        // Escape: let the parent decide, so its state never gets out of sync.
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        // The browser may skip `cancel` and close the dialog directly.
        if (event.target === event.currentTarget && !event.currentTarget.open) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 flex h-full max-h-none w-full max-w-none items-center-safe justify-center-safe overflow-y-auto bg-transparent p-0 text-inherit backdrop:bg-transparent"
    >
      {!isFullscreen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 h-full w-full bg-gray-400/50 backdrop-blur-[32px]"
          onClick={onClose}
        />
      )}
      <div
        className={cn(
          isFullscreen
            ? "h-full w-full"
            : "relative w-full rounded-3xl bg-white dark:bg-gray-900",
          className,
        )}
      >
        {children}
        {/* Last in the DOM so the content receives the initial focus. */}
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 z-999 flex h-9.5 w-9.5 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 sm:top-6 sm:right-6 sm:h-11 sm:w-11 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
                fill="currentColor"
              />
            </svg>
          </button>
        )}
      </div>
    </dialog>
  );
}

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../libs/utils";

const inputVariants = cva(
  "w-full rounded-md focus:outline-none shadow-sm transition-all duration-150 bg-white placeholder:text-gray-400",
  // w-full bg-transparent border-b border-gray-500 pb-2 pt-6 focus:outline-none transition-all
  {
    variants: {
      size: {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-5 py-3 text-lg",
      },
      tone: {
        default:
          "border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400",
        error:
          "border-red-400 focus:ring-2 focus:ring-red-400 focus:border-red-400",
        success:
          "border-green-400 focus:ring-2 focus:ring-green-400 focus:border-green-400",
      },
      disabled: {
        true: "bg-gray-100 text-gray-400 cursor-not-allowed opacity-80",
      },
    },
    defaultVariants: {
      size: "md",
      tone: "default",
      disabled: false,
    },
  },
);

export interface InputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "disabled">,
    VariantProps<typeof inputVariants> {
  label?: string;
  hint?: string;
  error?: string;
  id?: string;
  size?: "sm" | "md" | "lg";
  /** Rendered inside the input box, vertically centred, at the start. */
  startAdornment?: React.ReactNode;
  /** Rendered inside the input box, vertically centred, at the end. */
  endAdornment?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      className,
      size = "md",
      tone,
      disabled,
      id,
      startAdornment,
      endAdornment,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const messageId = error || hint ? `${inputId}-message` : undefined;
    const describedBy =
      [ariaDescribedBy, messageId].filter(Boolean).join(" ") || undefined;
    const resolvedTone = tone ?? (error ? "error" : undefined);
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {startAdornment && (
            <span className="absolute left-4 top-1/2 flex -translate-y-1/2 items-center">
              {startAdornment}
            </span>
          )}
          <input
            id={inputId}
            ref={ref}
            aria-invalid={error || resolvedTone === "error" ? true : undefined}
            className={cn(
              inputVariants({ size, tone: resolvedTone, disabled }),
              startAdornment && "pl-12",
              endAdornment && "pr-12",
              className,
            )}
            disabled={disabled ?? false}
            {...props}
            aria-describedby={describedBy}
          />
          {endAdornment && (
            <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center">
              {endAdornment}
            </span>
          )}
        </div>
        {error ? (
          <p id={messageId} className="text-sm text-red-500">
            {error}
          </p>
        ) : hint ? (
          <p id={messageId} className="text-sm text-gray-500">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
export { Input, inputVariants };
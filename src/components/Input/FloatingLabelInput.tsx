import React, { useState } from "react";
import { cn } from "../../libs/utils";
import { cva } from "class-variance-authority";

const wrapper = cva("relative w-full");
const inputCls = cva(
  "w-full bg-transparent border-b border-gray-500 pb-2 pt-6 focus:outline-none transition-all",
  {
    variants: {
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
      },
    },
    defaultVariants: { size: "md" },
  }
);

export interface FloatingLabelProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>,"size"> {
  label: string;
  size?: "sm" | "md" | "lg";
}

export const FloatingLabelInput = React.forwardRef<
  HTMLInputElement,
  FloatingLabelProps
>(({ label, size = "md", className, id, onChange, onFocus, onBlur, ...props }, ref) => {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const [focused, setFocused] = useState(false);
  const isControlled = props.value !== undefined;
  const [typed, setTyped] = useState(String(props.defaultValue ?? "") !== "");
  const filled = isControlled ? String(props.value) !== "" : typed;
  const shrink = focused || filled;
  return (
    <div className={wrapper()}>
      <input
        id={inputId}
        ref={ref}
        {...props}
        onChange={(e) => {
          if (!isControlled) setTyped(e.target.value !== "");
          onChange?.(e);
        }}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        className={cn(inputCls({ size }), className)}
      />
      <label
        htmlFor={inputId}
        className={cn(
          "absolute left-0 top-2 origin-left text-gray-500 pointer-events-none transform transition-all",
          shrink ? "-translate-y-4 scale-75" : "translate-y-0 scale-100"
        )}
      >
        {label}
      </label>
    </div>
  );
});
FloatingLabelInput.displayName = "FloatingLabelInput";
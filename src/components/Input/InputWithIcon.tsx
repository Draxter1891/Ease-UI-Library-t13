import React, { useEffect, useRef } from "react";
import { Input, type InputProps } from "./Input";
import { cn } from "../../libs/utils";
import gsap from "gsap";

type Props = Omit<InputProps, "startAdornment" | "endAdornment"> & {
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  iconColor?: string;
  animated?: boolean;
};

export const InputWithIcon = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      icon,
      iconPosition = "left",
      className,
      iconColor = "#9ca3af",
      animated = true,
      ...props
    },
    ref
  ) => {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const iconRef = useRef<HTMLSpanElement | null>(null);

    useEffect(() => {
      if (!animated || !iconRef.current || !wrapperRef.current) return;
      const input = wrapperRef.current.querySelector("input");

      const handleFocus = () => {
        gsap.to(iconRef.current, {
          scale: 1.15,
          y: 0,
          color: "#3b82f6",
          duration: 0.15,
          ease: "power2.out",
        });
      };
      const handleBlur = () => {
        gsap.to(iconRef.current, {
          scale: 1,
          y: 0,
          color: iconColor,
          duration: 0.25,
          ease: "power2.out",
        });
      };

      input?.addEventListener("focus", handleFocus);
      input?.addEventListener("blur", handleBlur);

      return () => {
        input?.removeEventListener("focus", handleFocus);
        input?.removeEventListener("blur", handleBlur);
      };
    }, [animated, iconColor]);

    // Tone colours (error/success) must not be overridden by the default look.
    const defaultTone = (props.tone ?? (props.error ? "error" : "default")) === "default";

    const iconNode = icon ? (
      <span
        ref={iconRef}
        className={cn(
          "pointer-events-none flex text-gray-400 transition-all duration-200",
          animated && "will-change-transform will-change-color"
        )}
        style={{ color: iconColor }}
      >
        {icon}
      </span>
    ) : undefined;

    return (
      <div ref={wrapperRef} className="w-full">
        <Input
          ref={ref}
          {...props}
          startAdornment={iconPosition === "left" ? iconNode : undefined}
          endAdornment={iconPosition === "right" ? iconNode : undefined}
          className={cn(
            "rounded-xl border bg-white shadow-sm transition-all duration-200",
            defaultTone &&
              "border-gray-300 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
            className
          )}
        />
      </div>
    );
  }
);

InputWithIcon.displayName = "InputWithIcon";
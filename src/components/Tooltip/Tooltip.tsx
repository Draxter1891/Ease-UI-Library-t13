import React from "react";
import { cn } from "../../libs/utils";

export type TooltipProps = {
  content: React.ReactNode;
  /**
   * A single element (e.g. a button or link) is used as the trigger as-is, so
   * it must be focusable. Anything else (text, several nodes) is wrapped in a
   * focusable span.
   */
  children: React.ReactNode;
  position?: "top" | "right" | "bottom" | "left";
  variant?: "dark" | "light";
  className?: string;
};

// Padding (not margin) creates the gap, so the pointer can travel from the
// trigger onto the tooltip without leaving the hover area.
const positionClasses = {
  top: "bottom-full left-1/2 pb-2 -translate-x-1/2",
  right: "left-full top-1/2 pl-2 -translate-y-1/2",
  bottom: "left-1/2 top-full pt-2 -translate-x-1/2",
  left: "right-full top-1/2 pr-2 -translate-y-1/2",
};

const Tooltip = ({
  content,
  children,
  position = "top",
  variant = "dark",
  className,
}: TooltipProps) => {
  const id = React.useId();
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);
  const visible = (hovered || focused) && !dismissed;

  // Escape hides the tooltip without moving the pointer or focus.
  React.useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDismissed(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const isSingleElement =
    React.isValidElement(children) && children.type !== React.Fragment;

  const trigger = isSingleElement ? (
    React.cloneElement(
      children as React.ReactElement<{ "aria-describedby"?: string }>,
      {
        "aria-describedby": [
          (children as React.ReactElement<{ "aria-describedby"?: string }>)
            .props["aria-describedby"],
          id,
        ]
          .filter(Boolean)
          .join(" "),
      }
    )
  ) : (
    <span tabIndex={0} aria-describedby={id} className="inline-flex">
      {children}
    </span>
  );

  return (
    <span
      className="relative inline-flex cursor-help"
      onMouseEnter={() => {
        setHovered(true);
        setDismissed(false);
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => {
        setFocused(true);
        setDismissed(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      {trigger}
      <span
        className={cn(
          "absolute z-10 w-max transition-opacity duration-200",
          positionClasses[position],
          visible ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <span
          id={id}
          role="tooltip"
          className={cn(
            "block max-w-56 rounded-md px-3 py-2 text-sm shadow-lg",
            variant === "light"
              ? "border border-gray-600 bg-white text-gray-900"
              : "border border-gray-600 bg-gray-900 text-white",
            className
          )}
        >
          {content}
        </span>
      </span>
    </span>
  );
};

export { Tooltip };
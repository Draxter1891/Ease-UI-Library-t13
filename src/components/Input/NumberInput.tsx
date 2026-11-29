import React from "react";
import { Input, type InputProps } from "./Input";

type NumberProps = Omit<
  InputProps,
  "type" | "onChange" | "value" | "defaultValue" | "min" | "max" | "step"
> & {
  value?: number | "";
  defaultValue?: number;
  onChange?: (value: number | "") => void;
  step?: number;
  min?: number;
  max?: number;
};

const clamp = (n: number, min?: number, max?: number) =>
  Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));

export const NumberInput = React.forwardRef<HTMLInputElement, NumberProps>(
  (
    { value, defaultValue, onChange, step = 1, min, max, disabled, ...props },
    ref,
  ) => {
    const [inner, setInner] = React.useState<number | "">(defaultValue ?? "");
    const current = value !== undefined ? value : inner;

    const commit = (next: number | "") => {
      if (value === undefined) setInner(next);
      onChange?.(next);
    };
    const bump = (dir: 1 | -1) => {
      const start = current === "" ? 0 : current;
      const next = start + dir * step;
      if (next > (max ?? Infinity) || next < (min ?? -Infinity)) return;
      commit(next);
    };

    return (
      <div className="flex items-stretch gap-2">
        <div className="flex-1">
          <Input
            {...props}
            ref={ref}
            type="number"
            step={step}
            min={min}
            max={max}
            disabled={disabled}
            value={current}
            onChange={(e) =>
              commit(e.target.value === "" ? "" : Number(e.target.value))
            }
          />
        </div>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            aria-label="Increase"
            disabled={!!disabled}
            onClick={() => bump(1)}
            className="px-3 py-1 bg-gray-100 rounded"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Decrease"
            disabled={!!disabled}
            onClick={() => bump(-1)}
            className="px-3 py-1 bg-gray-100 rounded"
          >
            −
          </button>
        </div>
      </div>
    );
  },
);
NumberInput.displayName = "NumberInput";

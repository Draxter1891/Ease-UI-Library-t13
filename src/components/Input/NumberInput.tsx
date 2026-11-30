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
      <div className="flex gap-2 h-fit items-end">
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
        <div className=" flex flex-row gap-1">
          <button
            type="button"
            aria-label="Increase"
            disabled={!!disabled}
            onClick={() => bump(1)}
            className="px-3 py-1 h-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 active:scale-95 rounded-md text-gray-700 text-xl font-extrabold select-none transition duration-150 ease-out"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Decrease"
            disabled={!!disabled}
            onClick={() => bump(-1)}
            className="px-3 py-1 h-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 active:scale-95 rounded-md text-gray-700 text-xl font-extrabold select-none transition duration-150 ease-out"
          >
            −
          </button>
        </div>
      </div>
    );
  },
);
NumberInput.displayName = "NumberInput";

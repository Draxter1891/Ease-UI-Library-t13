import React, { useState } from "react";
import { Input, type InputProps } from "./Input";
import { Eye, EyeOff } from "lucide-react"; // or any icon lib

type Props = Omit<InputProps, "type" | "endAdornment">;

export const PasswordInput = React.forwardRef<HTMLInputElement, Props>(
  (props, ref) => {
    const [show, setShow] = useState(false);
    return (
      <Input
        {...props}
        ref={ref}
        type={show ? "text" : "password"}
        endAdornment={
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow((s) => !s)}
            className="rounded p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
      />
    );
  }
);
PasswordInput.displayName = "PasswordInput";
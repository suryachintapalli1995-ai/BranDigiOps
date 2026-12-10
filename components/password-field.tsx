"use client";

import { useState } from "react";
import { Icon } from "@/components/auth-shell";
import { inputClass, labelClass } from "@/lib/ui";

export function PasswordField({
  id,
  label,
  placeholder,
  defaultValue,
  autoComplete,
  aside,
}: {
  id: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  autoComplete?: string;
  aside?: React.ReactNode;
}) {
  const [show, setShow] = useState(false);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
        {aside}
      </div>
      <div className="relative flex items-center">
        <Icon name="lock" className="pointer-events-none absolute left-3 text-text-muted" />
        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className={`${inputClass} pr-10`}
        />
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 text-text-muted hover:text-text-primary"
          onClick={() => setShow((value) => !value)}
        >
          <Icon name={show ? "visibility_off" : "visibility"} />
        </button>
      </div>
    </div>
  );
}

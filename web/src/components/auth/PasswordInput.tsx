"use client";

import { useState } from "react";
import Icon from "@/components/site/Icon";

/** Password field of the approved design: lock icon, show/hide toggle. Place inside a <Field>. */
export default function PasswordInput(props: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [show, setShow] = useState(false);
  return (
    <div className="inp-ic">
      <Icon name="lock" />
      <input {...props} type={show ? "text" : "password"} />
      <button className="pw-t" type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>
        <Icon name="eye" />
      </button>
    </div>
  );
}

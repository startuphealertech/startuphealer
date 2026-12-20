"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import LoginForm from "./LoginForm";

const OPEN_EVENT = "open-login";

/** Open the header login popup (approved design). The /login page shows the same form in-page. */
export const openLogin = () => window.dispatchEvent(new Event(OPEN_EVENT));

export default function LoginModal() {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const onOpen = () => {
      setKey((k) => k + 1); // fresh form each time
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Close after navigating away (e.g. "Create an account", or the redirect after logging in).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <Modal open={open} onClose={close} labelledBy="lgm-title" size="sm">
      <LoginForm key={key} idPrefix="lgm" onDone={close} />
    </Modal>
  );
}

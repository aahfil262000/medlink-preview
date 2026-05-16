"use client";

import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import DoctorModal from "./DoctorModal";
import HospitalModal from "./HospitalModal";

type ModalKey = "doctor" | "hospital" | null;

interface ModalContext {
  open: (key: Exclude<ModalKey, null>) => void;
  close: () => void;
}

const Ctx = createContext<ModalContext | null>(null);

export function useLandingModals(): ModalContext {
  const ctx = useContext(Ctx);
  if (!ctx) {
    throw new Error("useLandingModals must be used inside <LandingShell>");
  }
  return ctx;
}

export default function LandingShell({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<ModalKey>(null);

  const open = useCallback((key: Exclude<ModalKey, null>) => {
    setActive(key);
  }, []);
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close]);

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <DoctorModal open={active === "doctor"} onClose={close} />
      <HospitalModal open={active === "hospital"} onClose={close} />
    </Ctx.Provider>
  );
}

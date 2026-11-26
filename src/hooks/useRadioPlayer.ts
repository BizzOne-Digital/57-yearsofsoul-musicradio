"use client";

import { useContext } from "react";
import { RadioContext } from "@/components/radio/RadioPlayerProvider";

export function useRadioPlayer() {
  const ctx = useContext(RadioContext);
  if (!ctx) throw new Error("useRadioPlayer must be used inside <RadioPlayerProvider>");
  return ctx;
}

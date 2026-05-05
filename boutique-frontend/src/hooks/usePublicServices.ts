"use client";

import { useMemo } from "react";
import { SERVICES, type Service } from "@/data/services";

export const usePublicServices = () =>
  useMemo<Service[]>(() => SERVICES.filter((s) => s.active !== false), []);

"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { mountClouds } from "../lib/cloud";

export default function CloudMount() {
  const path = usePathname();
  useEffect(() => {
    mountClouds();
  }, [path]);
  return null;
}

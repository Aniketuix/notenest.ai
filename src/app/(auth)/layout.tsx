"use client";

import React from "react";
import { AuthFrame } from "@/components/layout/AppShell";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthFrame>{children}</AuthFrame>;
}

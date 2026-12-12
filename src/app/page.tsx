"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useWorkspace } from "@/context/WorkspaceContext";
import { AuthShell } from "@/components/layout/AppShell";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useWorkspace();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  return <AuthShell step="signin" />;
}

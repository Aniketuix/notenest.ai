"use client";
import { AuthFlowOverlay } from "@/components/auth/AuthFlowOverlay";
export default function SignInPage() {
  return <AuthFlowOverlay initialStep="signin" />;
}

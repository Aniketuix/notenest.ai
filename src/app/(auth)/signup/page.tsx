"use client";
import { AuthFlowOverlay } from "@/components/auth/AuthFlowOverlay";
export default function SignUpPage() {
  return <AuthFlowOverlay initialStep="signup" />;
}

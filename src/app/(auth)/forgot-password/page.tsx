"use client";
import { AuthFlowOverlay } from "@/components/auth/AuthFlowOverlay";
export default function ForgotPasswordPage() {
  return <AuthFlowOverlay initialStep="forgot" />;
}

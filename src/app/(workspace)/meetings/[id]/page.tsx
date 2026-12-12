"use client";
import { useParams } from "next/navigation";
import { MeetingDetailView } from "@/components/views/MeetingDetailView";

export default function MeetingDetailPage() {
  const params = useParams<{ id: string }>();
  const meetingId = params?.id || "getting-started-noter";
  return <MeetingDetailView meetingId={meetingId} />;
}

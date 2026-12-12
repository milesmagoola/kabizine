"use client";

import { useParams } from "next/navigation";
import ProfileView from "../ProfileView";

export default function OtherProfile() {
  const { profileId } = useParams<{ profileId: string }>();
  return <ProfileView profileId={profileId} />;
}

import { Suspense } from "react";
import { UserDetailClient } from "./client";

interface UserDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserDetailPage({ params }: UserDetailPageProps) {
  const { id } = await params;
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <UserDetailClient id={id} />
    </Suspense>
  );
}

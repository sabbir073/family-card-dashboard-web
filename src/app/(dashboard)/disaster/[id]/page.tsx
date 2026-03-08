import { Suspense } from "react";
import { DisasterDetailClient } from "./client";

interface DisasterDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function DisasterDetailPage({ params }: DisasterDetailPageProps) {
  const { id } = await params;
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <DisasterDetailClient id={id} />
    </Suspense>
  );
}

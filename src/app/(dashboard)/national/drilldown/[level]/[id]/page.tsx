import { Suspense } from "react";
import { DrilldownClient } from "./client";

interface DrilldownPageProps {
  params: Promise<{ level: string; id: string }>;
}

export default async function DrilldownPage({ params }: DrilldownPageProps) {
  const { level, id } = await params;
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <DrilldownClient level={level} id={id} />
    </Suspense>
  );
}

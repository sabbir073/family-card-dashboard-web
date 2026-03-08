import { Suspense } from "react";
import { BeneficiaryProfileClient } from "./client";

interface BeneficiaryProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function BeneficiaryProfilePage({ params }: BeneficiaryProfilePageProps) {
  const { id } = await params;
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <BeneficiaryProfileClient id={id} />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleDetailView } from "@/components/VehicleDetailView";
import { getVehicleBySlug } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "7-Seater Vehicles",
  description: "KIDA CABS 7-Seater Vehicles — up to 6-passenger family and group MPVs across Maharashtra.",
};

export default function SevenSeaterPage() {
  const vehicle = getVehicleBySlug("seven-seater");
  if (!vehicle) notFound();
  return <VehicleDetailView vehicle={vehicle} />;
}

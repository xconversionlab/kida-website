import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VehicleDetailView } from "@/components/VehicleDetailView";
import { getVehicleBySlug } from "@/lib/vehicles";

export const metadata: Metadata = {
  title: "Auto Rickshaw",
  description: "KIDA CABS Auto Rickshaw — everyday 3-passenger neighbourhood rides across Maharashtra.",
};

export default function AutoRickshawPage() {
  const vehicle = getVehicleBySlug("auto-rickshaw");
  if (!vehicle) notFound();
  return <VehicleDetailView vehicle={vehicle} />;
}
